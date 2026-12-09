/*
	Forty by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function ($) {
  var $window = $(window),
    $body = $("body"),
    $wrapper = $("#wrapper"),
    $header = $("#header"),
    $banner = $("#banner");

  // Load global responsive overrides across all pages.
  var responsiveStyleId = "responsive-overrides";

  if (!document.getElementById(responsiveStyleId)) {
    var responsiveLink = document.createElement("link");
    responsiveLink.id = responsiveStyleId;
    responsiveLink.rel = "stylesheet";
    var prefix = "";
    var mainScript = document.querySelector('script[src*="main.js"]');
    if (mainScript) {
      var src = mainScript.getAttribute("src") || "";
      var idx = src.indexOf("assets/");
      if (idx !== -1) {
        prefix = src.substring(0, idx);
      }
    }
    responsiveLink.href = prefix + "assets/css/responsive-overrides.css?v=20261208-21";
    document.head.appendChild(responsiveLink);
  }

  // Breakpoints.
  breakpoints({
    xlarge: ["1281px", "1680px"],
    large: ["981px", "1280px"],
    medium: ["737px", "980px"],
    small: ["481px", "736px"],
    xsmall: ["361px", "480px"],
    xxsmall: [null, "360px"],
  });

  /**
   * Applies parallax scrolling to an element's background image.
   * @return {jQuery} jQuery object.
   */
  $.fn._parallax =
    browser.name == "ie" || browser.name == "edge" || browser.mobile
      ? function () {
          return $(this);
        }
      : function (intensity) {
          var $window = $(window),
            $this = $(this);

          if (this.length == 0 || intensity === 0) return $this;

          if (this.length > 1) {
            for (var i = 0; i < this.length; i++) $(this[i])._parallax(intensity);

            return $this;
          }

          if (!intensity) intensity = 0.25;

          $this.each(function () {
            var $t = $(this),
              on,
              off;

            on = function () {
              $t.css("background-position", "center center", "important");

              $window.on("scroll._parallax", function () {
                var pos = parseInt($window.scrollTop()) - parseInt($t.position().top);

                $t.css("background-position", "center " + pos * (-1 * intensity) + "px");
              });
            };

            off = function () {
              $t.css("background-position", "center center");

              $window.off("scroll._parallax");
            };

            breakpoints.on("<=medium", off);
            breakpoints.on(">medium", on);
          });

          $window.off("load._parallax resize._parallax").on("load._parallax resize._parallax", function () {
            $window.trigger("scroll");
          });

          return $(this);
        };

  // Play initial animations on page load.
  if (document.readyState === "complete") {
    $body.removeClass("is-preload");
  } else {
    $window.on("load", function () {
      window.setTimeout(function () {
        $body.removeClass("is-preload");
      }, 100);
    });
  }

  // Clear transitioning state on hide (pagehide is sufficient).
  $window.on("pagehide", function () {
    window.setTimeout(function () {
      $(".is-transitioning").removeClass("is-transitioning");
    }, 250);
  });

  // Fix: Enable IE-only tweaks.
  if (browser.name == "ie" || browser.name == "edge") $body.addClass("is-ie");

  // Scrolly.
  try {
    if ($.fn.scrolly) {
      $(".scrolly").scrolly({
        offset: function () {
          return $header.height() - 2;
        },
      });
    }
  } catch (e) {}

  // Tiles.
  try {
    var $tiles = $(".tiles > article");

    $tiles.each(function () {
      var $this = $(this),
        $image = $this.find(".image"),
        $img = $image.find("img"),
        $link = $this.find(".link"),
        $x,
        x;

      // Image.
      if ($img.length > 0 && $img.attr("src")) {
        $this.css("background-image", "url(" + $img.attr("src") + ")");
      }

      // Set position.
      if ((x = $img.data("position"))) $image.css("background-position", x);

      // Hide original.
      $image.hide();

      // Link.
      if ($link.length > 0) {
        var linkLabel = $.trim($link.first().text()) || $.trim($this.find("h3, h2").first().text()) || "Mehr erfahren";
        $x = $link
          .clone()
          .text("")
          .addClass("primary")
          .attr({
            "aria-label": linkLabel,
            "aria-hidden": "true",
            tabindex: "-1",
          })
          .appendTo($this);

        $link = $link.add($x);

        $link.on("click", function (event) {
          var href = $link.attr("href");

          // Check if href is valid
          if (!href || href === "#" || href === "undefined") {
            return;
          }

          // Prevent default.
          event.stopPropagation();
          event.preventDefault();

          // Target blank?
          if ($link.attr("target") == "_blank") {
            // Open in new tab.
            window.open(href, "_blank", "noopener,noreferrer");
          }

          // Otherwise ...
          else {
            // Start transitioning.
            $this.addClass("is-transitioning");
            $wrapper.addClass("is-transitioning");

            // Redirect.
            window.setTimeout(function () {
              location.href = href;
            }, 500);
          }
        });
      }
    });
  } catch (e) {}

  // Header.
  if ($banner.length > 0 && $header.hasClass("alt")) {
    $window.on("resize", function () {
      $window.trigger("scroll");
    });

    $window.on("load", function () {
      $banner.scrollex({
        bottom: $header.height() + 10,
        terminate: function () {
          $header.removeClass("alt");
        },
        enter: function () {
          $header.addClass("alt");
        },
        leave: function () {
          $header.removeClass("alt");
          $header.addClass("reveal");
        },
      });

      window.setTimeout(function () {
        $window.triggerHandler("scroll");
      }, 100);
    });
  }

  // Banner.
  $banner.each(function () {
    var $this = $(this),
      $image = $this.find(".image"),
      $img = $image.find("img");

    // Parallax.
    $this._parallax(0.275);

    // Image.
    if ($image.length > 0) {
      // Set image.
      $this.css("background-image", "url(" + $img.attr("src") + ")");

      // Hide original.
      $image.hide();
    }
  });

  // Menu.
  var $menu = $("#menu"),
    $menuInner;

  if ($menu.length > 0 && !$menu.data("menu-initialized")) {
    $menu.data("menu-initialized", true);
    $menu.wrapInner('<div class="inner"></div>');
    $menuInner = $menu.children(".inner");
    $menuInner.prepend(
      '<div class="menu-header"><span class="menu-title">Navigation</span><a class="close" href="#menu" aria-label="Menü schließen">Close</a></div>',
    );
    $menu._locked = false;

    // Highlight active link in menu
    try {
      var currentPath = decodeURIComponent(window.location.pathname).replace(/\/$/, "") || "/index.html";
      $menuInner.find("a[href]").each(function () {
        var rawHref = $(this).attr("href");
        if (!rawHref || rawHref.charAt(0) === "#") return;
        var linkPath = decodeURIComponent(new URL(rawHref, window.location.href).pathname).replace(/\/$/, "");
        if (linkPath === currentPath) {
          $(this).addClass("is-active");
        }
      });
    } catch (e) {}

    $menu._lock = function () {
      if ($menu._locked) return false;

      $menu._locked = true;

      window.setTimeout(function () {
        $menu._locked = false;
      }, 250);

      return true;
    };

    $menu._show = function () {
      if ($menu._lock()) $body.addClass("is-menu-visible");
    };

    $menu._hide = function () {
      if (!$body.hasClass("is-menu-visible")) return;
      if ($menu._lock()) $body.removeClass("is-menu-visible");
    };

    $menu._toggle = function () {
      if ($menu._lock()) $body.toggleClass("is-menu-visible");
    };

    $menuInner
      .on("click", function (event) {
        event.stopPropagation();
      })
      .on("click", "a", function (event) {
        var href = $(this).attr("href");

        // Check if href is valid
        if (!href || href === "#" || href === "undefined") {
          return;
        }

        if (href === "#menu") {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();
          $menu._hide();
          return;
        }

        event.preventDefault();
        event.stopPropagation();

        // Hide.
        $menu._hide();

        // Redirect.
        window.setTimeout(function () {
          window.location.href = href;
        }, 220);
      });

    $menu
      .appendTo($body)
      .on("click", function (event) {
        event.stopPropagation();
        event.preventDefault();

        $body.removeClass("is-menu-visible");
      });

    $(document)
      .on("click", 'a[href="#menu"]', function (event) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        $menu._toggle();
      })
      .on("click", function (event) {
        if ($(event.target).closest('#menu, a[href="#menu"]').length === 0) {
          $menu._hide();
        }
      })
      .on("keydown", function (event) {
        if (event.key === "Escape" || event.keyCode == 27) $menu._hide();
      });
  }
})(jQuery);
