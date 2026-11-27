(() => {
  function installScrollControls(hook) {
    let frame = 0;
    let controls;
    let endOfPage;

    function updateVisibility() {
      frame = 0;
      const scroller = document.scrollingElement;
      // Exclude room reserved for the controls so short pages stay button-free.
      const clearance = endOfPage.offsetHeight;
      const scrollable = scroller.scrollHeight - clearance > scroller.clientHeight + 1;
      controls.hidden = !scrollable;
      document.body.classList.toggle('lunar-can-scroll', scrollable);
    }

    function scheduleVisibility() {
      if (controls && !frame) frame = requestAnimationFrame(updateVisibility);
    }

    function makeButton(label, arrow, goToBottom) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'lunar-scroll-button';
      button.setAttribute('aria-label', label);
      const icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = arrow;
      button.append(icon);
      button.addEventListener('click', () => {
        window.scrollTo({
          top: goToBottom ? document.scrollingElement.scrollHeight : 0,
          behavior: 'instant',
        });
      });
      return button;
    }

    hook.mounted(() => {
      const article = document.querySelector('#main');
      if (!article) return;

      endOfPage = document.createElement('div');
      endOfPage.className = 'lunar-scroll-end';
      endOfPage.setAttribute('aria-hidden', 'true');
      article.parentElement.append(endOfPage);

      controls = document.createElement('div');
      controls.className = 'lunar-scroll-controls';
      controls.hidden = true;
      controls.setAttribute('role', 'group');
      controls.setAttribute('aria-label', '页面滚动');
      controls.append(makeButton('回到顶部', '↑', false), makeButton('跳到底部', '↓', true));
      document.body.append(controls);

      const observer = new ResizeObserver(scheduleVisibility);
      observer.observe(article.parentElement);
      observer.observe(article);
      window.addEventListener('resize', scheduleVisibility);
      scheduleVisibility();
    });

    hook.doneEach(scheduleVisibility);
  }

  const config = window.$docsify;
  config.plugins = [...(config.plugins || []), installScrollControls];
})();
