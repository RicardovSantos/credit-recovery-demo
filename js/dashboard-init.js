(function () {
      var active = document.querySelector('.dash-view.is-active');
      if (!active) {
        var first = document.querySelector('.dash-view');
        if (first) first.classList.add('is-active');
      }
    })();
