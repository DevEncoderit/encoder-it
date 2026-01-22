/* -------- ------------------------------------------
            Home page Theme Toggle js Start 
 ---------- ------------------------------------------*/
jQuery(document).ready(function ($) {
  const btn = $("#themeToggle");
  const darkIcon = $(".dark-icon");
  const lightIcon = $(".light-icon");

  // --- Load Saved Theme from localStorage ---
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    $("body").addClass("light_mode");
    lightIcon.removeClass("hidden");
    darkIcon.addClass("hidden");
  } else {
    $("body").removeClass("light_mode");
    lightIcon.addClass("hidden");
    darkIcon.removeClass("hidden");
  }

  // --- Toggle Theme on Button Click ---
  btn.on("click", function () {
    $("body").toggleClass("light_mode");

    if ($("body").hasClass("light_mode")) {
      lightIcon.removeClass("hidden");
      darkIcon.addClass("hidden");
      localStorage.setItem("theme", "light");
    } else {
      lightIcon.addClass("hidden");
      darkIcon.removeClass("hidden");
      localStorage.setItem("theme", "dark");
    }
  });
});

/* -------- ------------------------------------------
          active menu color and image js Start 
 ---------- ------------------------------------------*/
jQuery(document).ready(function ($) {
  const currentPage = window.location.pathname.split("/").pop();

  $("a[href]").each(function () {
    const href = $(this).attr("href");

    if (href === currentPage) {
      $(this).addClass("active");
      $(this).find(".menu-hover-bg").addClass("active-menu-bg");
    }
  });
});

/* -------- ------------------------------------------
         menu background color add js Start 
 ---------- ------------------------------------------*/
jQuery(document).ready(function ($) {
  if (jQuery(".encoderItHeader").length) {
    const header = jQuery(".encoderItHeader");
    const toggleClass = "is-sticky";
    const scrollLimit = 1;

    // Page reload হলে check
    if (jQuery(window).scrollTop() > scrollLimit) {
      header.addClass(toggleClass);
    }

    // Scroll event
    jQuery(window).on("scroll", function () {
      if (jQuery(this).scrollTop() > scrollLimit) {
        header.addClass(toggleClass);
      } else {
        header.removeClass(toggleClass);
      }
    });
  }
});

/* -------- ------------------------------------------
            Home page banner slider js Start 
 ---------- ------------------------------------------*/
jQuery(function ($) {
  const $slider = $(".customSliderBanner");
  const $slides = $slider.find(".slideBanner");
  const $dots = $(".customSliderBanner")
    .closest("section")
    .find("button.w-2\\.5");
  const $next = $(".slider-next");
  const $prev = $(".slider-prev");

  let current = 0;
  let total = $slides.length;
  let interval = null;
  let delay = 5000;

  function showSlide(index) {
    if (index === current) return;
    $slides.eq(current).stop(true, true).fadeOut(600).removeClass("is-active");
    $slides.eq(index).stop(true, true).fadeIn(600).addClass("is-active");
    $dots.removeClass("bg-(--color-text-hover)");
    $dots.eq(index).addClass("bg-(--color-text-hover)");

    current = index;
  }

  function nextSlide() {
    let next = current + 1;
    if (next >= total) next = 0;
    showSlide(next);
  }

  function prevSlide() {
    let prev = current - 1;
    if (prev < 0) prev = total - 1;
    showSlide(prev);
  }

  function startAuto() {
    stopAuto();
    interval = setInterval(nextSlide, delay);
  }

  function stopAuto() {
    if (interval) clearInterval(interval);
  }

  $slides.hide().eq(0).show().addClass("is-active");
  $dots.eq(0).addClass("bg-(--color-text-hover)");
  startAuto();

  $next.on("click", function () {
    nextSlide();
    startAuto();
  });

  $prev.on("click", function () {
    prevSlide();
    startAuto();
  });

  $dots.each(function (index) {
    $(this).on("click", function () {
      showSlide(index);
      startAuto();
    });
  });

  $slider.on("mouseenter", stopAuto).on("mouseleave", startAuto);

  let startX = 0;
  let isDragging = false;

  $slider.on("mousedown touchstart", function (e) {
    isDragging = true;
    startX =
      e.type === "touchstart" ? e.originalEvent.touches[0].clientX : e.clientX;
    stopAuto();
  });

  $(document).on("mousemove touchmove", function (e) {
    if (!isDragging) return;
    let currentX =
      e.type === "touchmove" ? e.originalEvent.touches[0].clientX : e.clientX;
    let diff = currentX - startX;
  });

  $(document).on("mouseup touchend", function (e) {
    if (!isDragging) return;
    isDragging = false;
    let endX =
      e.type === "touchend"
        ? e.originalEvent.changedTouches[0].clientX
        : e.clientX;
    let diff = endX - startX;

    if (diff > 50) {
      prevSlide();
    } else if (diff < -50) {
      nextSlide();
    }

    startAuto();
  });
});

/* -------- ------------------------------------------
       Home page Animate Counter js Start 
 ---------- ------------------------------------------*/
jQuery(document).ready(function ($) {
  const SPEED = 100; // smaller = faster

  function animateCounter($el) {
    const target = parseInt($el.data("target"), 10);
    let current = 0;
    const increment = target / SPEED;

    function update() {
      current += increment;

      if (current < target) {
        $el.text(Math.ceil(current));
        requestAnimationFrame(update);
      } else {
        $el.text(target);
      }
    }
    update();
  }

  // Intersection Observer
  const observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter($(entry.target));
          obs.unobserve(entry.target); // only once
        }
      });
    },
    {
      threshold: 0.5,
    }
  );

  $(".counterNumber").each(function () {
    observer.observe(this);
  });
});

// /* -------- ------------------------------------------
//        Home page testimonial slider js Start
//  ---------- ------------------------------------------*/
(function ($) {
  $.fn.scrollSlider = function (options) {
    const defaults = {
      delay: 3000,
      speed: 1000,
      wheelRestartDelay: 1200,
      dragSpeed: 1.3,
      itemSelector: ".slider-item",
    };

    const settings = $.extend({}, defaults, options);

    return this.each(function () {
      const slider = $(this);
      const el = slider[0];
      let items = slider.find(settings.itemSelector);

      let isDown = false;
      let startX = 0;
      let scrollStart = 0;
      let autoTimer = null;
      let userInteracting = false;

      /* ---------- CLONE FOR INFINITE ---------- */
      const cloneCount =
        Math.ceil(el.clientWidth / items.first().outerWidth(true)) + 1;

      items.slice(0, cloneCount).clone(true).appendTo(slider);
      items = slider.find(settings.itemSelector);

      /* ---------- HELPERS ---------- */
      function canScroll() {
        return el.scrollWidth > el.clientWidth;
      }

      function itemWidth() {
        return items.first().outerWidth(true);
      }

      function originalScrollWidth() {
        return itemWidth() * (items.length - cloneCount);
      }

      /* ---------- ACTIVE ITEM ---------- */
      function updateActive() {
        const scrollLeft = el.scrollLeft;
        const w = itemWidth();
        const index = Math.round(scrollLeft / w);

        items.removeClass("active");
        items.eq(index).addClass("active");
      }

      /* ---------- SMOOTH SCROLL ---------- */
      function smoothScroll(target) {
        const start = el.scrollLeft;
        const change = target - start;
        const startTime = performance.now();

        function animate(time) {
          const progress = Math.min((time - startTime) / settings.speed, 1);
          const ease = progress * (2 - progress);
          el.scrollLeft = start + change * ease;

          updateActive(); // ✅ ACTIVE UPDATE

          if (progress < 1) requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
      }

      /* ---------- AUTO SLIDE (SEAMLESS) ---------- */
      function startAuto() {
        if (!canScroll() || userInteracting) return;

        stopAuto();

        autoTimer = setInterval(() => {
          let next = el.scrollLeft + itemWidth();

          // 🔁 clone area এ ঢুকলে instant jump
          if (next >= originalScrollWidth()) {
            el.scrollLeft = 0;
            next = itemWidth();
          }

          smoothScroll(next);
        }, settings.delay);
      }

      function stopAuto() {
        clearInterval(autoTimer);
        autoTimer = null;
      }

      /* ---------- DRAG ---------- */
      slider.on("mousedown", (e) => {
        if (!canScroll()) return;

        userInteracting = true;
        isDown = true;
        startX = e.pageX;
        scrollStart = el.scrollLeft;
        stopAuto();
        slider.addClass("dragging");
        e.preventDefault();
      });

      $(document).on("mouseup", () => {
        if (!isDown) return;
        isDown = false;
        userInteracting = false;
        slider.removeClass("dragging");
        startAuto();
      });

      slider.on("mousemove", (e) => {
        if (!isDown) return;
        el.scrollLeft = scrollStart - (e.pageX - startX) * settings.dragSpeed;
        updateActive(); // ✅ ACTIVE UPDATE
      });

      /* ---------- WHEEL ---------- */
      slider.on("wheel", (e) => {
        if (!canScroll()) return;

        userInteracting = true;
        stopAuto();
        el.scrollLeft += e.originalEvent.deltaY;

        updateActive(); // ✅ ACTIVE UPDATE

        clearTimeout(slider.data("wheelTimer"));
        slider.data(
          "wheelTimer",
          setTimeout(() => {
            userInteracting = false;
            startAuto();
          }, settings.wheelRestartDelay)
        );
      });

      /* ---------- HOVER / TOUCH ---------- */
      slider.on("mouseenter touchstart", () => {
        userInteracting = true;
        stopAuto();
      });

      slider.on("mouseleave touchend touchcancel", () => {
        userInteracting = false;
        startAuto();
      });

      /* ---------- RESIZE ---------- */
      $(window).on("resize", () => {
        stopAuto();
        startAuto();
        updateActive(); // ✅
      });

      /* ---------- INIT ---------- */
      updateActive(); // ✅ initial active
      startAuto();
    });
  };
})(jQuery);

/* ---------- INIT ---------- */
jQuery(function () {
  $(".js-scroll-slider").scrollSlider();
});

// /* -------- ------------------------------------------
//      Home page autoplay_hover_pause_slider js Start
//  ---------- ------------------------------------------*/
jQuery(document).ready(function ($) {
  const $sliders = $(".autoplay_hover_pause_slider");

  $sliders.each(function () {
    const $slider = $(this);
    const slides = $slider.children().toArray();

    // Clone slides for seamless loop (same as JS)
    slides.forEach(function (slide) {
      const clone = slide.cloneNode(true);
      $slider.append(clone);
    });

    let speed = 1.5;
    let position = 0;
    let isPaused = false;

    // Hover pause (only this slider)
    $slider.on("mouseenter", function () {
      isPaused = true;
    });

    $slider.on("mouseleave", function () {
      isPaused = false;
    });

    function animate() {
      if (!isPaused) {
        position -= speed;

        const firstSlide = $slider.children()[0];
        const slideWidth = firstSlide.offsetWidth + 24;

        if (Math.abs(position) >= slideWidth) {
          $slider.append(firstSlide);
          position += slideWidth;
        }

        $slider[0].style.transform = `translateX(${position}px)`;
      }

      requestAnimationFrame(animate);
    }

    animate();
  });
});

// /* -------- ------------------------------------------
//        Portfolio page scroll slider Counter js Start
//  ---------- ------------------------------------------*/
jQuery(document).ready(function ($) {
  $(".portfolioSlider").each(function () {
    const slider = $(this);
    let isDown = false;
    let startX;
    let scrollLeft;

    function canScrollHorizontally() {
      const el = slider[0];
      return el.scrollWidth > el.clientWidth;
    }

    slider.on("mousedown", function (e) {
      if (!canScrollHorizontally()) return;

      isDown = true;
      slider.addClass("dragging");
      startX = e.pageX - slider.offset().left;
      scrollLeft = slider.scrollLeft();
      e.preventDefault();
    });

    slider.on("mouseleave mouseup", function () {
      isDown = false;
      slider.removeClass("dragging");
    });

    slider.on("mousemove", function (e) {
      if (!isDown || !canScrollHorizontally()) return;

      const x = e.pageX - slider.offset().left;
      const walk = (x - startX) * 1.5;
      slider.scrollLeft(scrollLeft - walk);
    });

    slider.on("wheel", function (e) {
      if (!canScrollHorizontally()) return;

      e.preventDefault();
      slider.scrollLeft(slider.scrollLeft() + e.originalEvent.deltaY);
    });

    const scrollAmount = 200;
    slider
      .closest(".allProduct")
      .find(".slider-next")
      .on("click", function () {
        slider.animate({ scrollLeft: slider.scrollLeft() + scrollAmount }, 400);
      });

    slider
      .closest(".allProduct")
      .find(".slider-prev")
      .on("click", function () {
        slider.animate({ scrollLeft: slider.scrollLeft() - scrollAmount }, 400);
      });
  });
});

// /* -------- ------------------------------------------
//        Image Gallery page js Start
//  ---------- ------------------------------------------*/
jQuery(document).ready(function ($) {
  const $modal = $("#galleryModal");
  const $slides = $(".carousel-item");
  const $galleryImgs = $("[data-index]");
  const $closeBtn = $("#modalClose");
  const $prevBtn = $("#prevBtn");
  const $nextBtn = $("#nextBtn");
  const $zoomInBtn = $("#zoomIn");
  const $zoomOutBtn = $("#zoomOut");
  const $fullscreenBtn = $("#fullscreen");

  let currentIndex = 0;
  let scale = 1;

  // Show slide
  function showSlide(index) {
    $slides.each(function (i) {
      $(this).toggleClass("hidden", i !== index);
      $(this).find("img").css("transform", "scale(1)");
    });
    scale = 1;
  }

  // Open modal
  $galleryImgs.on("click", function () {
    currentIndex = parseInt($(this).data("index"));
    showSlide(currentIndex);
    $modal.removeClass("hidden");
    $("body").css("overflow", "hidden");
  });

  // Close modal
  $closeBtn.on("click", function () {
    $modal.addClass("hidden");
    $("body").css("overflow", "");
  });

  // Navigation
  $prevBtn.on("click", function () {
    currentIndex = (currentIndex - 1 + $slides.length) % $slides.length;
    showSlide(currentIndex);
  });

  $nextBtn.on("click", function () {
    currentIndex = (currentIndex + 1) % $slides.length;
    showSlide(currentIndex);
  });

  // Zoom In
  $zoomInBtn.on("click", function () {
    if (scale < 3) {
      scale += 0.1;
      $slides.eq(currentIndex).find("img").css("transform", `scale(${scale})`);
    }
  });

  // Zoom Out
  $zoomOutBtn.on("click", function () {
    if (scale > 1) {
      scale -= 0.1;
      $slides.eq(currentIndex).find("img").css("transform", `scale(${scale})`);
    }
  });

  // Fullscreen
  $fullscreenBtn.on("click", function () {
    const img = $slides.eq(currentIndex).find("img")[0];
    if (img.requestFullscreen) {
      img.requestFullscreen();
    }
  });
});
