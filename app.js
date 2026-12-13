(() => {
  'use strict';

  const worlds = {
    wings: { label: '출동! 슈퍼윙스', icon: '✈️', records: globalThis.atlasWings },
    octonauts: { label: '바다 탐험대 옥토넛', icon: '🐙', records: globalThis.atlasOctonauts },
    carbot: { label: '헬로카봇', icon: '🤖', records: globalThis.atlasCarbot },
    poli: { label: '로보카 폴리', icon: '🚓', records: globalThis.atlasPoli },
  };
  const normalize = (value) => String(value ?? '').normalize('NFKC').toLowerCase().replace(/\s+/gu, '');
  const friends = Object.entries(worlds).flatMap(([series, world]) => (world.records ?? []).map((record) => {
    const wiki = globalThis.atlasWiki?.[record.id];
    const description = wiki?.description ?? record.description;
    return {
      ...record,
      description,
      series,
      sources: [...(wiki?.sources ?? []), ...(record.sources ?? [])],
      media: [...(wiki?.media ?? []), ...(record.media ?? [])],
      search: [record.name, ...(record.aliases ?? []), record.role, description].map(normalize),
    };
  }));
  const friendsById = new Map(friends.map((friend) => [friend.id, friend]));
  const select = (selector) => document.querySelector(selector);
  const worldButtons = [...document.querySelectorAll('[data-world]')];
  const query = select('#query');
  const favoritesButton = select('#favorites');
  const cards = select('#cards');
  const empty = select('#empty');
  const dialog = select('#detail');
  const detail = select('#detail-body');
  const closeButton = dialog.querySelector('[data-close]');
  const storageKey = 'character-atlas-favorites';

  let selectedWorld = 'all';
  let favoritesOnly = false;
  let currentFriend;
  let opener;
  let saved = new Set();
  try {
    const values = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    if (Array.isArray(values)) saved = new Set(values);
  } catch {
    // Keep favorites available for this visit if persistent storage is unavailable.
  }

  function element(tag, className, label) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (label != null) node.textContent = label;
    return node;
  }

  function button(className, label) {
    const node = element('button', className, label);
    node.type = 'button';
    return node;
  }

  function mediaFor(friend) {
    const entries = [...(globalThis.atlasMedia?.[friend.id] ?? []), ...(friend.media ?? [])];
    const urls = new Set();
    return entries.filter(({ url }) => {
      if (!url || urls.has(url)) return false;
      urls.add(url);
      return true;
    });
  }

  function art(friend, media, { className = '', onImage, onImageError } = {}) {
    const region = element('span', `art ${className}`.trim());
    region.dataset.series = friend.series;
    const fallback = element('span', 'art__fallback');
    const icon = element('span', 'art__icon', worlds[friend.series].icon);
    icon.setAttribute('aria-hidden', 'true');
    const label = element('span', 'art__label', '그림이 아직 없어요');
    fallback.append(icon, label);
    region.append(fallback);
    function tryImage(index) {
      const item = media[index];
      if (!item) {
        if (index > 0) label.textContent = '그림을 불러올 수 없어요';
        return;
      }
      label.textContent = '그림 불러오는 중';
      const img = element('img', 'art__image');
      img.alt = item.alt || `${friend.name} 모습`;
      img.decoding = 'async';
      img.style.visibility = 'hidden';
      if (className) img.loading = 'lazy';
      img.addEventListener('load', () => {
        fallback.hidden = true;
        img.style.removeProperty('visibility');
        onImage?.(item);
      }, { once: true });
      img.addEventListener('error', () => {
        onImageError?.(item);
        img.remove();
        tryImage(index + 1);
      }, { once: true });
      region.append(img);
      img.src = item.url;
    }
    tryImage(0);
    return region;
  }

  function updateFavoriteButton(control, friend) {
    const active = saved.has(friend.id);
    control.setAttribute('aria-pressed', String(active));
    control.setAttribute('aria-label', `${friend.name} ${active ? '즐겨찾기에서 빼기' : '즐겨찾기에 담기'}`);
    control.textContent = control.classList.contains('atlas-card__heart')
      ? (active ? '♥' : '♡')
      : (active ? '♥ 즐겨찾기에서 빼기' : '♡ 즐겨찾기에 담기');
  }

  function favoriteButton(friend, className) {
    const control = button(className);
    control.dataset.favorite = friend.id;
    updateFavoriteButton(control, friend);
    control.addEventListener('click', () => {
      if (saved.has(friend.id)) saved.delete(friend.id);
      else saved.add(friend.id);
      try {
        localStorage.setItem(storageKey, JSON.stringify([...saved]));
      } catch {
        // The current visit still keeps the selection.
      }
      if (favoritesOnly) {
        const cardWasFocused = cards.contains(document.activeElement);
        renderCards();
        if (cardWasFocused) (cards.querySelector('.atlas-card__open') ?? empty.querySelector('[data-reset]')).focus();
      }
      document.querySelectorAll(`[data-favorite="${friend.id}"]`).forEach((peer) => updateFavoriteButton(peer, friend));
    });
    return control;
  }

  function cardFor(friend) {
    const card = element('article', 'atlas-card');
    card.dataset.series = friend.series;
    const open = button('atlas-card__open');
    open.dataset.friend = friend.id;
    open.setAttribute('aria-label', `${friend.name} 알아보기`);
    open.append(
      art(friend, mediaFor(friend), { className: 'atlas-card__art' }),
      element('span', 'atlas-card__badge', friend.role),
      element('span', 'atlas-card__name', friend.name),
      element('span', 'atlas-card__intro', friend.intro),
    );
    open.addEventListener('click', () => {
      opener = open;
      openFriend(friend);
    });
    card.append(open, favoriteButton(friend, 'atlas-card__heart'));
    return card;
  }

  function renderCards() {
    const term = normalize(query.value);
    const matches = friends.filter((friend) => (
      (selectedWorld === 'all' || friend.series === selectedWorld) &&
      (!favoritesOnly || saved.has(friend.id)) &&
      (!term || friend.search.some((value) => value.includes(term)))
    ));
    worldButtons.forEach((control) => control.setAttribute('aria-pressed', String(control.dataset.world === selectedWorld)));
    favoritesButton.setAttribute('aria-pressed', String(favoritesOnly));
    select('#results-title').textContent = favoritesOnly ? '즐겨찾는 친구들' : (worlds[selectedWorld]?.label ?? '모든 친구들');
    select('#result-count').textContent = `${matches.length}명`;
    empty.hidden = matches.length > 0;
    empty.querySelector('[data-empty-message]').textContent = favoritesOnly && !saved.size
      ? '하트를 눌러 좋아하는 친구를 담아 봐요.'
      : '조건에 맞는 친구가 없어요. 다른 이름으로 찾아봐요.';
    cards.replaceChildren(...matches.map(cardFor));
  }

  function galleryFor(friend) {
    const region = element('figure', 'detail-art');
    const media = mediaFor(friend);
    const failedImages = new Set();
    let index = 0;
    const frame = element('div');
    const caption = element('figcaption', 'gallery-caption');
    const indicator = element('span', 'gallery-index');
    indicator.setAttribute('aria-live', 'polite');

    function showCaption(item) {
      caption.textContent = item?.caption ?? '';
      if (item?.credit) {
        caption.append(' · ');
        if (item.sourceUrl) {
          const link = element('a', '', item.credit);
          link.href = item.sourceUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          caption.append(link);
        } else {
          caption.append(item.credit);
        }
      }
      caption.hidden = !caption.textContent;
      indicator.textContent = media.length ? `${index + 1} / ${media.length}` : '';
    }

    function showImage(offset = 0) {
      if (media.length) index = (index + offset + media.length) % media.length;
      const direction = offset < 0 ? -1 : 1;
      const choices = media
        .map((_, step) => media[(index + direction * step + media.length) % media.length])
        .filter((item) => !failedImages.has(item.url));
      if (!choices.length && failedImages.size) return;
      const drawing = art(friend, choices, {
        onImageError(item) {
          failedImages.add(item.url);
        },
        onImage(loaded) {
          if (frame.firstElementChild !== drawing) return;
          index = media.indexOf(loaded);
          showCaption(loaded);
        },
      });
      frame.replaceChildren(drawing);
      showCaption();
    }

    region.append(frame);
    if (media.length > 1) {
      const controls = element('div', 'gallery-controls');
      const previous = button('', '이전 그림');
      const next = button('', '다음 그림');
      previous.addEventListener('click', () => showImage(-1));
      next.addEventListener('click', () => showImage(1));
      controls.append(previous, indicator, next);
      region.append(controls);
      region.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        showImage(event.key === 'ArrowLeft' ? -1 : 1);
      });
    }
    region.append(caption);
    showImage();
    return region;
  }

  function renderDetail(friend) {
    dialog.dataset.series = friend.series;
    const copy = element('div', 'detail-copy');
    const title = element('h2', '', friend.name);
    title.id = 'detail-title';
    dialog.setAttribute('aria-labelledby', title.id);
    const facts = element('div', 'detail-facts');
    facts.append(element('span', '', friend.role));
    if (friend.aliases?.length) facts.append(element('span', '', friend.aliases.join(' · ')));
    const observe = element('section', 'detail-observe');
    observe.append(element('h3', '', '찾아봐요'), element('p', '', friend.observe));
    const actions = element('div', 'detail-actions');
    actions.append(favoriteButton(friend, 'detail-favorite'));
    copy.append(
      element('p', 'detail-eyebrow', worlds[friend.series].label),
      title,
      facts,
      element('p', 'detail-intro', friend.intro),
      element('p', 'detail-description', friend.description),
      observe,
      actions,
    );

    const related = (friend.related ?? []).map((id) => friendsById.get(id)).filter(Boolean);
    if (related.length) {
      const section = element('section', 'detail-related');
      const links = element('div', 'related-list');
      for (const other of related) {
        const control = button('related-card', other.name);
        control.addEventListener('click', () => openFriend(other));
        links.append(control);
      }
      section.append(element('h3', '', '함께 만나요'), links);
      copy.append(section);
    }

    const sources = (friend.sources ?? []).filter(({ url }) => /^https?:\/\//i.test(url));
    if (sources.length) {
      const section = element('details', 'detail-source');
      const links = element('ul');
      for (const source of sources) {
        const item = element('li');
        const link = element('a', '', source.label);
        link.href = source.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        item.append(link);
        links.append(item);
      }
      section.append(element('summary', '', '참고 자료'), links);
      copy.append(section);
    }

    detail.replaceChildren(galleryFor(friend), copy);
    dialog.scrollTop = 0;
    detail.scrollTop = 0;
  }

  function openFriend(friend) {
    const url = `#friend/${friend.id}`;
    if (dialog.open) history.replaceState(history.state, '', url);
    else history.pushState({ atlasDetail: true }, '', url);
    syncLocation();
  }

  function returnFocus() {
    const replacement = opener && cards.querySelector(`[data-friend="${opener.dataset.friend}"]`);
    (opener?.isConnected ? opener : replacement ?? query).focus({ preventScroll: true });
  }

  function syncLocation() {
    const match = /^#friend\/([a-z0-9-]+)$/i.exec(location.hash);
    const friend = match && friendsById.get(match[1]);
    if (!friend) {
      if (dialog.open) dialog.close();
      if (currentFriend) returnFocus();
      currentFriend = undefined;
      opener = undefined;
      return;
    }
    if (friend === currentFriend && dialog.open) return;
    currentFriend = friend;
    renderDetail(friend);
    if (!dialog.open) dialog.showModal();
    closeButton.focus({ preventScroll: true });
  }

  function closeFriend() {
    if (history.state?.atlasDetail) {
      history.back();
    } else {
      const url = new URL(location.href);
      url.hash = '';
      history.replaceState(history.state, '', url);
      syncLocation();
    }
  }

  worldButtons.forEach((control) => control.addEventListener('click', () => {
    selectedWorld = control.dataset.world;
    renderCards();
  }));
  query.addEventListener('input', renderCards);
  favoritesButton.addEventListener('click', () => {
    favoritesOnly = !favoritesOnly;
    renderCards();
  });
  function resetFilters() {
    selectedWorld = 'all';
    favoritesOnly = false;
    query.value = '';
    renderCards();
  }

  empty.querySelector('[data-reset]').addEventListener('click', () => {
    resetFilters();
    query.focus();
  });
  select('.brand')?.addEventListener('click', (event) => {
    event.preventDefault();
    resetFilters();
    window.scrollTo(0, 0);
  });
  closeButton.addEventListener('click', closeFriend);
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeFriend();
  });
  window.addEventListener('popstate', syncLocation);
  window.addEventListener('hashchange', syncLocation);
  renderCards();
  syncLocation();
})();
