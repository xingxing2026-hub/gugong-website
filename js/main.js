(function () {
    "use strict";
    function initCarousel() {
        var carousel = document.getElementById("iot_carousel");
        if (!carousel) return;

        var track = document.getElementById("iot_carousel_track");
        var prevBtn = document.getElementById("iot_carousel_prev");
        var nextBtn = document.getElementById("iot_carousel_next");
        var indicators = document.getElementById("iot_carousel_indicators");

        var slides = track.children;
        var total = slides.length;
        var current = 0;
        var autoTimer = null;
        var isPaused = false;

        for (var i = 0; i < total; i++) {
            var dot = document.createElement("span");
            dot.className = "iot_indicator";
            if (i === 0) dot.classList.add("iot_indicator_active");
            dot.setAttribute("data-index", i);
            dot.addEventListener("click", function () {
                var idx = parseInt(this.getAttribute("data-index"));
                goTo(idx);
            });
            indicators.appendChild(dot);
        }

        var indicatorDots = indicators.children;

        function goTo(index) {
            if (index < 0) index = total - 1;
            if (index >= total) index = 0;

            current = index;
            track.style.transform = "translateX(-" + (current * 100) + "%)"
            for (var j = 0; j < indicatorDots.length; j++) {
                indicatorDots[j].classList.remove("iot_indicator_active");
            }
            indicatorDots[current].classList.add("iot_indicator_active");
        }

        function prev() { goTo(current - 1); }
        function next() { goTo(current + 1); }

        prevBtn.addEventListener("click", function () {
            prev();
            resetAutoPlay();
        });
        nextBtn.addEventListener("click", function () {
            next();
            resetAutoPlay();
        });

        function startAutoPlay() {
            autoTimer = setInterval(function () {
                if (!isPaused) next();
            }, 4000);
        }

        function stopAutoPlay() {
            if (autoTimer) {
                clearInterval(autoTimer);
                autoTimer = null;
            }
        }

        function resetAutoPlay() {
            stopAutoPlay();
            startAutoPlay();
        }

        carousel.addEventListener("mouseenter", function () {
            isPaused = true;
        });
        carousel.addEventListener("mouseleave", function () {
            isPaused = false;
        });

        var touchStartX = 0;
        var touchEndX = 0;

        carousel.addEventListener("touchstart", function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carousel.addEventListener("touchend", function (e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            var diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    next();
                } else {
                    prev();
                }
                resetAutoPlay();
            }
        }

        startAutoPlay();
    }

    function initTabs() {
        var tabNav = document.getElementById("iot_tab_nav");
        if (!tabNav) return;

        var buttons = tabNav.querySelectorAll(".iot_tab_btn");
        var panels = document.querySelectorAll(".iot_tab_panel");

        buttons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                var targetTab = this.getAttribute("data-tab");

                buttons.forEach(function (b) {
                    b.classList.remove("iot_tab_active");
                });
                this.classList.add("iot_tab_active");

                panels.forEach(function (panel) {
                    panel.classList.remove("iot_tab_show");
                    if (panel.id === "iot_tab_" + targetTab) {
                        panel.classList.add("iot_tab_show");
                    }
                });
            });

            
            btn.addEventListener("mouseenter", function () {
            });
        });
    }

    function initElevator() {
        var elevator = document.getElementById("iot_elevator");
        if (!elevator) return;

        var items = elevator.querySelectorAll(".iot_elevator_item");
        var navHeight = document.getElementById("iot_nav").offsetHeight;
        var hero = document.getElementById("iot_hero");
        var heroBottom = hero.offsetTop + hero.offsetHeight;

        function onScroll() {
            var scrollY = window.scrollY || document.documentElement.scrollTop;

            if (scrollY > heroBottom - 100) {
                elevator.classList.add("iot_elevator_show");
            } else {
                elevator.classList.remove("iot_elevator_show");
            }

            var targets = ["iot_hero", "iot_services", "iot_carousel_section", "iot_exhibitions", "iot_collections"];
            var currentTarget = "iot_hero";

            for (var i = 0; i < targets.length; i++) {
                var el = document.getElementById(targets[i]);
                if (el) {
                    var rectTop = el.getBoundingClientRect().top;
                    if (rectTop <= 150) {
                        currentTarget = targets[i];
                    }
                }
            }

            items.forEach(function (item) {
                var target = item.getAttribute("data-target");
                if (target === currentTarget) {
                    item.classList.add("iot_elevator_active");
                } else {
                    item.classList.remove("iot_elevator_active");
                }
            });
        }

        items.forEach(function (item) {
            item.addEventListener("click", function (e) {
                e.preventDefault();
                var targetId = this.getAttribute("data-target");
                var targetEl = document.getElementById(targetId);
                if (targetEl) {
                    var targetTop = targetEl.offsetTop - navHeight + 1;
                    smoothScrollTo(targetTop, 600);
                }
            });
        });

        var backTop = document.getElementById("iot_back_top");
        if (backTop) {
            backTop.addEventListener("click", function (e) {
                e.preventDefault();
                smoothScrollTo(0, 600);
            });
        }

        function smoothScrollTo(targetY, duration) {
            var startY = window.scrollY || document.documentElement.scrollTop;
            var diff = targetY - startY;
            var startTime = null;

            function step(timestamp) {
                if (!startTime) startTime = timestamp;
                var progress = Math.min((timestamp - startTime) / duration, 1);
                var easeProgress = progress < 0.5
                    ? 4 * progress * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;

                window.scrollTo(0, startY + diff * easeProgress);

                if (progress < 1) {
                    requestAnimationFrame(step);
                }
            }

            requestAnimationFrame(step);
        }
        var scrollTimer = null;
        window.addEventListener("scroll", function () {
            if (scrollTimer) {
                requestAnimationFrame(onScroll);
            } else {
                scrollTimer = requestAnimationFrame(function () {
                    onScroll();
                    scrollTimer = null;
                });
            }
        }, { passive: true });

        onScroll();
    }

    function initBackTop() {
        var backTop = document.getElementById("iot_back_top");
        if (!backTop) return;

        backTop.addEventListener("click", function (e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    function initNumberAnim() {
        var numEl = document.getElementById("iot_visit_num");
        if (!numEl) return;

        var targetNum = 12345678;
        var duration = 2000;
        var startTime = null;

        function animate(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            var current = Math.floor(targetNum * progress);
            numEl.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    requestAnimationFrame(animate);
                    observer.disconnect();
                }
            });
        }, { threshold: 0.3 });

        observer.observe(numEl);
    }

    function initNavScroll() {
        var nav = document.getElementById("iot_nav");
        if (!nav) return;

        window.addEventListener("scroll", function () {
            var scrollY = window.scrollY || document.documentElement.scrollTop;
            if (scrollY > 50) {
                nav.style.boxShadow = "0 4px 25px rgba(0, 0, 0, 0.3)";
            } else {
                nav.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.15)";
            }
        }, { passive: true });
    }

    function initHamburger() {
        var hamburger = document.getElementById("iot_hamburger");
        var menu = document.querySelector(".iot_nav_menu");
        if (!hamburger || !menu) return;

        hamburger.addEventListener("click", function () {
            menu.classList.toggle("iot_menu_open");
        });

        var links = menu.querySelectorAll(".iot_nav_link");
        links.forEach(function (link) {
            link.addEventListener("click", function () {
                if (window.innerWidth <= 768) {
                    menu.classList.remove("iot_menu_open");
                }
            });
        });
    }

    function initCollectionModal() {
        var items = document.querySelectorAll(".iot_collection_item");
        if (items.length === 0) return;

        var collectionData = {
            "书画": {
                img: "https://images.pexels.com/photos/1048273/pexels-photo-1048273.jpeg?auto=compress&cs=tinysrgb&w=800",
                desc: "故宫博物院收藏的中国古代绘画与书法作品，涵盖从晋唐到明清历代名家真迹，包括《清明上河图》《千里江山图》等传世名作，承载着中华民族数千年的艺术传承与文化精髓。"
            },
            "陶瓷": {
                img: "https://images.pexels.com/photos/3561282/pexels-photo-3561282.jpeg?auto=compress&cs=tinysrgb&w=800",
                desc: "故宫藏中国古代陶瓷器，上起新石器时代，下至清末民初，跨越八千年历史。其中宋代五大名窑瓷器、元代青花、明代斗彩、清代珐琅彩等，均为举世无双的艺术瑰宝。"
            },
            "玉器": {
                img: "https://images.pexels.com/photos/956702/pexels-photo-956702.jpeg?auto=compress&cs=tinysrgb&w=800",
                desc: "故宫藏玉器包括礼仪用玉、陈设用玉、日用佩玉等，涵盖新石器时代至清代的历代佳品。其中乾隆时期的'大禹治水'玉山，是世界上最大的玉雕之一。"
            },
            "青铜器": {
                img: "https://images.pexels.com/photos/2810047/pexels-photo-2810047.jpeg?auto=compress&cs=tinysrgb&w=800",
                desc: "故宫藏青铜器上起夏代，下至清末，包括礼器、乐器、兵器、生产工具等。其中商代饕餮纹方鼎、西周大盂鼎等，均为研究商周历史的珍贵实物资料。"
            },
            "家具": {
                img: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800",
                desc: "故宫藏明清宫廷家具，以黄花梨、紫檀、红木等名贵木材制成，造型典雅、工艺精湛。其中清代'紫檀雕花大案'、黄花梨圈椅等，是中国传统家具艺术的巅峰代表。"
            },
            "服饰": {
                img: "https://images.pexels.com/photos/1040483/pexels-photo-1040483.jpeg?auto=compress&cs=tinysrgb&w=800",
                desc: "故宫藏宫廷服饰包括皇帝龙袍、皇后凤冠、朝服、便服等，涵盖明清两代服饰制度与织造工艺。其中缂丝、织锦、刺绣等传统工艺，至今令人叹为观止。"
            }
        };

        var modal = document.createElement("div");
        modal.id = "iot_modal";
        modal.className = "iot_modal";
        modal.innerHTML =
            '<div class="iot_modal_overlay"></div>' +
            '<div class="iot_modal_content">' +
            '<button class="iot_modal_close" aria-label="关闭">✕</button>' +
            '<div class="iot_modal_body"></div>' +
            '</div>';
        document.body.appendChild(modal);

        var overlay = modal.querySelector(".iot_modal_overlay");
        var closeBtn = modal.querySelector(".iot_modal_close");
        var body = modal.querySelector(".iot_modal_body");

        function openModal(html) {
            body.innerHTML = html;
            modal.classList.add("iot_modal_show");
            document.body.style.overflow = "hidden";
        }

        function closeModal() {
            modal.classList.remove("iot_modal_show");
            document.body.style.overflow = "";
        }

        overlay.addEventListener("click", closeModal);
        closeBtn.addEventListener("click", closeModal);
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") closeModal();
        });

        items.forEach(function (item) {
            item.addEventListener("click", function () {
                var name = this.querySelector(".iot_collection_name").textContent;
                var count = this.querySelector(".iot_collection_count").textContent;
                var cardImgSrc = this.querySelector(".iot_collection_img img").src;
                var data = collectionData[name];

                openModal(
                    '<div class="iot_modal_detail">' +
                    '<div class="iot_modal_img-wrap">' +
                    '<img class="iot_modal_img" src="' + cardImgSrc + '" alt="' + name + '" loading="lazy">' +
                    '</div>' +
                    '<div class="iot_modal_info">' +
                    '<h3>' + name + '</h3>' +
                    '<p class="iot_modal_count">藏品数量：<strong>' + count + '</strong> 件/套</p>' +
                    '<p class="iot_modal_desc">' + data.desc + '</p>' +
                    '</div>' +
                    '</div>'
                );
            });
        });
    }

    function initSectionAnim() {
        var sections = document.querySelectorAll(
            ".iot_services, .iot_carousel_section, .iot_exhibitions, .iot_collections"
        );

        sections.forEach(function (sec) {
            sec.style.opacity = "0";
            sec.style.transform = "translateY(30px)";
            sec.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        });

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                }
            });
        }, { threshold: 0.1 });

        sections.forEach(function (sec) {
            observer.observe(sec);
        });
    }


    function initCursorTrail() {
        if (window.matchMedia("(max-width: 768px)").matches) return;

        var colors = ["#8B1A1A", "#C41E3A", "#D4A574", "#FFD700"];
        var dots = [];
        var maxDots = 12;
        for (var i = 0; i < maxDots; i++) {
            var dot = document.createElement("div");
            dot.className = "iot_cursor_dot";
            dot.style.setProperty("--delay", (i * 25) + "ms");
            document.body.appendChild(dot);
            dots.push({ el: dot, x: -100, y: -100 });
        }

        var mouseX = -100, mouseY = -100;
        document.addEventListener("mousemove", function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateTrail() {
            var x = mouseX, y = mouseY;
            for (var i = 0; i < dots.length; i++) {
                var d = dots[i];
                d.x += (x - d.x) * 0.3;
                d.y += (y - d.y) * 0.3;
                d.el.style.left = (d.x - 4) + "px";
                d.el.style.top = (d.y - 4) + "px";
                d.el.style.opacity = 1 - (i / dots.length) * 0.7;
                d.el.style.background = colors[i % colors.length];
            }
            requestAnimationFrame(animateTrail);
        }
        animateTrail();
    }

    function initPetals() {
        var hero = document.getElementById("iot_hero");
        if (!hero) return;

        var petalCount = 22;
        for (var i = 0; i < petalCount; i++) {
            var petal = document.createElement("div");
            petal.className = "iot_petal";
            petal.textContent = ["❄", "❅", "❆", "✦"][Math.floor(Math.random() * 4)];
            petal.style.left = Math.random() * 100 + "%";
            petal.style.fontSize = (8 + Math.random() * 18) + "px";
            petal.style.animationDelay = Math.random() * 10 + "s";
            petal.style.animationDuration = (10 + Math.random() * 8) + "s";
            petal.style.opacity = 0.4 + Math.random() * 0.5;
            hero.appendChild(petal);
        }
    }

    function initCard3DTilt() {
        var cards = document.querySelectorAll(
            ".iot_exhibit_card, .iot_collection_item, .iot_service_card"
        );

        cards.forEach(function (card) {
            card.addEventListener("mousemove", function (e) {
                var rect = this.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var y = e.clientY - rect.top;
                var px = (x / rect.width - 0.5) * 10;
                var py = (y / rect.height - 0.5) * -10;
                this.style.transform = "perspective(600px) rotateX(" + py + "deg) rotateY(" + px + "deg) translateY(-3px)";
            });

            card.addEventListener("mouseleave", function () {
                this.style.transform = "";
            });
        });
    }

    function initRipple() {
        var buttons = document.querySelectorAll(
            ".iot_btn, .iot_card_more, .iot_search_btn, .iot_nav_link"
        );

        buttons.forEach(function (btn) {
            btn.addEventListener("click", function (e) {
                var rect = this.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var y = e.clientY - rect.top;

                var ripple = document.createElement("span");
                ripple.className = "iot_ripple";
                ripple.style.left = x + "px";
                ripple.style.top = y + "px";

                this.appendChild(ripple);
                setTimeout(function () { ripple.remove(); }, 600);
            });
        });
    }

    function initParallax() {
        var bg = document.querySelector(".iot_hero_bg");
        if (!bg) return;

        window.addEventListener("scroll", function () {
            var scrollY = window.scrollY || document.documentElement.scrollTop;
            if (scrollY < 800) {
                bg.style.transform = "translateY(" + (scrollY * 0.3) + "px)";
            }
        }, { passive: true });
    }

    function initSkeleton() {
        var imgs = document.querySelectorAll("img[loading='lazy'], .iot_exhibit_img img, .iot_collection_img img");
        imgs.forEach(function (img) {
            // 父容器加骨架
            var parent = img.parentElement;
            if (parent && !parent.classList.contains("iot_social_circle")) {
                parent.classList.add("iot_skeleton");
            }
            img.addEventListener("load", function () {
                if (parent) parent.classList.remove("iot_skeleton");
                img.style.opacity = "1";
            });
            img.style.opacity = "0";
            img.style.transition = "opacity 0.5s ease";
        });
    }

    function initTabHeight() {
        var content = document.querySelector(".iot_tab_content");
        if (!content) return;

        var panels = document.querySelectorAll(".iot_tab_panel");
        var activePanel = document.querySelector(".iot_tab_show");
        if (activePanel) {
            content.style.height = activePanel.offsetHeight + "px";
        }

        var btns = document.querySelectorAll(".iot_tab_btn");
        btns.forEach(function (btn) {
            btn.addEventListener("click", function () {
                setTimeout(function () {
                    var shown = document.querySelector(".iot_tab_show");
                    if (shown) content.style.height = shown.offsetHeight + "px";
                }, 50);
            });
        });
    }

    function initDarkMode() {
        var nav = document.getElementById("iot_nav");
        if (!nav) return;

        var toggle = document.createElement("button");
        toggle.className = "iot_dark_toggle";
        toggle.textContent = "🌙";
        toggle.title = "切换深色模式";
        toggle.setAttribute("aria-label", "切换深色模式");
        nav.appendChild(toggle);
        var saved = localStorage.getItem("iot_dark");
        if (saved === "true") {
            document.body.classList.add("iot_dark");
            toggle.textContent = "☀️";
        }

        toggle.addEventListener("click", function () {
            var isDark = document.body.classList.toggle("iot_dark");
            toggle.textContent = isDark ? "☀️" : "🌙";
            localStorage.setItem("iot_dark", isDark ? "true" : "false");
        });
    }

    function initNumberAnimPlus() {
        var numEl = document.getElementById("iot_visit_num");
        if (!numEl) return;

        var targetNum = 1862690;
        var duration = 2500;

        function animate(timestamp) {
            var startTime = null;
            var run = function (t) {
                if (!startTime) startTime = t;
                var progress = Math.min((t - startTime) / duration, 1);
                var ease = progress < 0.5
                    ? 4 * progress * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
                var current = Math.floor(targetNum * ease);
                numEl.textContent = current.toLocaleString();
                if (progress < 1) requestAnimationFrame(run);
            };
            requestAnimationFrame(run);
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animate();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.3 });

        observer.observe(numEl);
    }

    function initPlumBlossom() {
        var sections = document.querySelectorAll(".iot_services, .iot_exhibitions, .iot_collections");
        if (sections.length === 0) return;

        sections.forEach(function (sec) {
            var count = 12;
            for (var i = 0; i < count; i++) {
                var flower = document.createElement("div");
                flower.className = "iot_plum";
                flower.innerHTML =
                    '<svg width="22" height="22" viewBox="0 0 22 22">' +
                    '<g fill="#C41E3A" opacity="0.25">' +
                    '<circle cx="11" cy="4" r="3.5"/>' +
                    '<circle cx="17" cy="8" r="3.5"/>' +
                    '<circle cx="15" cy="15" r="3.5"/>' +
                    '<circle cx="7" cy="15" r="3.5"/>' +
                    '<circle cx="5" cy="8" r="3.5"/>' +
                    '<circle cx="11" cy="11" r="2.5" fill="#FFD700" opacity="0.4"/>' +
                    '</g></svg>';
                flower.style.left = Math.random() * 100 + "%";
                flower.style.top = -20 + "px";
                flower.style.animationDelay = Math.random() * 12 + "s";
                flower.style.animationDuration = (12 + Math.random() * 8) + "s";
                flower.style.width = (14 + Math.random() * 12) + "px";
                flower.style.height = flower.style.width;
                sec.appendChild(flower);
            }
        });
    }

    function initInkMountain() {
        var carSection = document.querySelector(".iot_carousel_section");
        if (!carSection) return;

        var ink = document.createElement("div");
        ink.className = "iot_ink_mountain";
        ink.innerHTML =
            '<svg width="260" height="140" viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg">' +
            '<g fill="#8B1A1A" opacity="0.1">' +
            '<path d="M0 140 L0 80 Q40 20 80 55 Q110 80 140 40 Q170 5 200 50 Q230 85 260 60 L260 140 Z"/>' +
            '<path d="M0 140 L0 100 Q30 60 60 85 Q90 105 120 75 Q150 55 180 80 Q210 105 240 85 L260 95 L260 140 Z" opacity="0.06"/>' +
            '<circle cx="210" cy="35" r="12" fill="#D4A574" opacity="0.2"/>' +
            '</g>' +
            '</svg>';
        carSection.appendChild(ink);

        var tower = document.createElement("div");
        tower.className = "iot_pagoda";
        tower.innerHTML =
            '<svg width="70" height="110" viewBox="0 0 70 110">' +
            '<g fill="#8B1A1A" opacity="0.15">' +
            '<rect x="30" y="75" width="10" height="30"/>' +
            '<polygon points="10,75 60,75 35,55"/>' +
            '<rect x="28" y="55" width="14" height="20"/>' +
            '<polygon points="15,55 55,55 35,38"/>' +
            '<rect x="30" y="38" width="10" height="17"/>' +
            '<polygon points="20,38 50,38 35,25"/>' +
            '<rect x="32" y="25" width="6" height="13"/>' +
            '<polygon points="25,25 45,25 35,14"/>' +
            '<line x1="35" y1="14" x2="35" y2="0" stroke="#8B1A1A" stroke-width="1" opacity="0.3"/>' +
            '</g>' +
            '</svg>';
        carSection.appendChild(tower);
    }

    function initSearch() {
        var input = document.querySelector(".iot_search_input");
        var btn = document.querySelector(".iot_search_btn");
        if (!input || !btn) return;
        var keywordMap = {
            "首页": "iot_hero",
            "故宫": "iot_hero",
            "hero": "iot_hero",

            "公告": "iot_services",
            "资讯": "iot_services",
            "学术": "iot_services",
            "研究": "iot_services",
            "学术研究": "iot_services",
            "闫志": "iot_services",
            "吴国盛": "iot_services",
            "张天度": "iot_services",
            "陈彦堂": "iot_services",
            "科研": "iot_services",
            "论文": "iot_services",
            "讲座": "iot_services",
            "参观": "iot_services",
            "开放": "iot_services",
            "时间": "iot_services",
            "票务": "iot_services",
            "门票": "iot_services",
            "服务": "iot_services",
            "交通": "iot_services",
            "地铁": "iot_services",
            "公交": "iot_services",
            "自驾": "iot_services",
            "路线": "iot_services",
            "地图": "iot_services",

            "展览": "iot_exhibitions",
            "珍宝馆": "iot_exhibitions",
            "钟表馆": "iot_exhibitions",
            "书画馆": "iot_exhibitions",
            "陶瓷馆": "iot_exhibitions",
            "常设": "iot_exhibitions",
            "临时": "iot_exhibitions",
            "数字": "iot_exhibitions",
            "VR": "iot_exhibitions",
            "vr": "iot_exhibitions",
            "视频": "iot_exhibitions",

            "藏品": "iot_collections",
            "文物": "iot_collections",
            "书画": "iot_collections",
            "陶瓷": "iot_collections",
            "玉器": "iot_collections",
            "青铜": "iot_collections",
            "家具": "iot_collections",
            "服饰": "iot_collections",

            "轮播": "iot_carousel_section",
            "推荐": "iot_carousel_section"
        };

        function doSearch() {
            var keyword = input.value.trim();
            if (!keyword) {
                input.focus();
                return;
            }

            var targetId = keywordMap[keyword];

            if (!targetId) {
                var keys = Object.keys(keywordMap);
                for (var i = 0; i < keys.length; i++) {
                    if (keyword.indexOf(keys[i]) !== -1 || keys[i].indexOf(keyword) !== -1) {
                        targetId = keywordMap[keys[i]];
                        break;
                    }
                }
            }

            if (targetId) {
                var targetEl = document.getElementById(targetId);
                if (targetEl) {
                    var navHeight = document.getElementById("iot_nav") ? document.getElementById("iot_nav").offsetHeight : 80;
                    var targetTop = targetEl.offsetTop - navHeight + 1;
                    window.scrollTo({
                        top: targetTop,
                        behavior: "smooth"
                    });
                    input.value = "";
                    input.blur();
                }
            } else {
                input.style.borderColor = "#C41E3A";
                input.placeholder = "没有找到：" + keyword;
                setTimeout(function () {
                    input.style.borderColor = "";
                    input.placeholder = "搜索...";
                    input.value = "";
                }, 2000);
            }
        }

        btn.addEventListener("click", doSearch);
        input.addEventListener("keydown", function (e) {
            if (e.key === "Enter") doSearch();
        });
    }

    function init() {
        initCursorTrail();
        initPetals();
        initPlumBlossom();
        initInkMountain();
        initCard3DTilt();
        initRipple();
        initParallax();
        initSkeleton();
        initTabHeight();
        initDarkMode();
        initCarousel();
        initTabs();
        initElevator();
        initBackTop();
        initNumberAnimPlus();
        initNavScroll();
        initHamburger();
        initCollectionModal();
        initSectionAnim();
        initSearch();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

    function initNavExtras() {
        var greet = document.getElementById("iot_nav_greeting");
        if (greet) {
            function updateGreeting() {
                var now = new Date();
                var h = now.getHours();
                var weekdays = ["日", "一", "二", "三", "四", "五", "六"];
                var dateStr = now.getFullYear() + "年" + (now.getMonth() + 1) + "月" + now.getDate() + "日 · 周" + weekdays[now.getDay()];
                var timeStr = now.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });

                var hello;
                if (h >= 5 && h < 9) hello = "早上好";
                else if (h >= 9 && h < 12) hello = "上午好";
                else if (h >= 12 && h < 14) hello = "中午好";
                else if (h >= 14 && h < 18) hello = "下午好";
                else if (h >= 18 && h < 22) hello = "晚上好";
                else hello = "夜深了";

                var season;
                var m = now.getMonth() + 1;
                if (m >= 3 && m <= 5) season = "🌸 春日";
                else if (m >= 6 && m <= 8) season = "☀️ 盛夏";
                else if (m >= 9 && m <= 11) season = "🍂 金秋";
                else season = "❄️ 寒冬";

                greet.innerHTML = '<span class="iot_greet_hello">' + hello + '，游客</span>' +
                    '<span class="iot_greet_date">' + dateStr + '</span>' +
                    '<span class="iot_greet_time">' + timeStr + '</span>' +
                    '<span class="iot_greet_season">' + season + '</span>';
            }
            updateGreeting();
            setInterval(updateGreeting, 30000);
        }
        var input = document.querySelector(".iot_search_input");
        var clearBtn = document.getElementById("iot_search_clear");
        if (input && clearBtn) {
            clearBtn.style.display = "none";
            input.addEventListener("input", function () {
                clearBtn.style.display = this.value.length > 0 ? "inline-flex" : "none";
            });
            clearBtn.addEventListener("click", function () {
                input.value = "";
                input.focus();
                clearBtn.style.display = "none";
            });
        }
    }

    initNavExtras();
    var quizQuestions = [
        { q: "故宫旧称是什么？", opts: ["大明宫", "紫禁城", "兴庆宫", "未央宫"], a: 1 },
        { q: "紫禁城在哪一年建成？", opts: ["1405年", "1420年", "1644年", "1925年"], a: 1 },
        { q: "故宫博物院正式成立于哪一年？", opts: ["1912年", "1925年", "1949年", "1987年"], a: 1 },
        { q: "故宫占地面积大约多少万平方米？", opts: ["44万", "72万", "96万", "108万"], a: 1 },
        { q: "以下哪一个不属于故宫四座城门？", opts: ["午门", "神武门", "承天门", "东华门"], a: 2 },
        { q: "目前游客参观故宫的唯一入口是？", opts: ["神武门", "午门", "西华门", "东华门"], a: 1 },
        { q: "不属于外朝三大殿的是？", opts: ["太和殿", "中和殿", "交泰殿", "保和殿"], a: 2 },
        { q: "属于内廷后三宫的是？", opts: ["乾清宫、交泰殿、坤宁宫", "乾清宫、翊坤宫、永和宫", "景仁宫、延禧宫、钟粹宫", "坤宁宫、承乾宫、永和宫"], a: 0 },
        { q: "太和殿俗称？", opts: ["养心殿", "金銮殿", "皇极殿", "文华殿"], a: 1 },
        { q: "太和殿屋顶的样式，等级最高的是？", opts: ["歇山顶", "重檐庑殿顶", "攒尖顶", "悬山顶"], a: 1 },
        { q: "太和殿主要用途是？", opts: ["皇帝日常居住", "举行重大典礼", "太后居住", "藏书"], a: 1 },
        { q: "故宫城墙高约多少米？", opts: ["6米", "10米", "15米", "20米"], a: 1 },
        { q: "故宫四角的建筑叫做？", opts: ["亭台", "角楼", "牌楼", "阙楼"], a: 1 },
        { q: "\"紫禁城\"名称的来源和什么有关？", opts: ["五行学说", "古代星象", "皇家姓氏", "地理位置"], a: 1 },
        { q: "故宫在哪一年列入《世界文化遗产名录》？", opts: ["1925年", "1949年", "1987年", "2000年"], a: 2 },
        { q: "故宫里的大铜缸主要作用是？", opts: ["祈福许愿", "储水防火", "养鱼观赏", "盛放贡品"], a: 1 },
        { q: "保和殿后方巨大石雕叫做？", opts: ["九龙壁", "云龙阶石", "丹陛石", "御路石"], a: 1 },
        { q: "故宫里所说的\"金砖\"材质是？", opts: ["黄金", "铜合金", "细料方砖", "玉石"], a: 2 },
        { q: "延禧宫内西洋风格的建筑遗迹叫？", opts: ["琉璃楼", "水晶宫", "西洋楼", "宝月楼"], a: 1 },
        { q: "文渊阁最初主要用来存放哪部典籍？", opts: ["《史记》", "《四库全书》", "《永乐大典》", "《资治通鉴》"], a: 1 },
        { q: "清代前期，谁在乾清宫居住、处理政务？", opts: ["皇后", "皇帝", "太后", "太子"], a: 1 },
        { q: "清代坤宁宫主要用途是？", opts: ["皇帝书房", "皇后居所+萨满祭祀场所", "皇子居所", "佛堂"], a: 1 },
        { q: "故宫建筑布局以什么为核心，讲究对称？", opts: ["金水河", "中轴线", "御花园", "文华殿"], a: 1 },
        { q: "故宫外朝的功能是？", opts: ["皇室日常起居", "处理政务、举办大典", "休闲游玩", "存放文物"], a: 1 },
        { q: "故宫博物院官方英文名称是？", opts: ["The Forbidden City", "The Palace Museum", "Gugong Museum", "Imperial Palace"], a: 1 },
        { q: "民间流传故宫房屋数量说法是？", opts: ["八千八百八十八间半", "九千九百九十九间半", "一万零一间", "七千二百间"], a: 1 },
        { q: "武英殿在古代主要功能是？", opts: ["皇家藏书、刻印书籍", "后宫居所", "练兵场地", "祭祀场所"], a: 0 },
        { q: "御花园位于故宫哪个位置？", opts: ["太和殿南侧", "坤宁宫北侧", "东华门旁", "文华殿北侧"], a: 1 },
        { q: "故宫主体建筑结构是？", opts: ["砖石拱券结构", "木构架榫卯结构", "钢结构", "夯土结构"], a: 1 },
        { q: "抗战时期故宫文物为躲避战火的转移历史叫？", opts: ["文物西迁", "文物南迁", "文物东迁", "文物北迁"], a: 1 }
    ];

    function initQuiz() {
        var trigger = document.getElementById("iot_quiz_trigger");
        if (!trigger) return;

        var modal = document.createElement("div");
        modal.id = "iot_quiz_modal";
        modal.className = "iot_quiz_modal";
        modal.innerHTML =
            '<div class="iot_quiz_overlay"></div>' +
            '<div class="iot_quiz_content">' +
            '<button class="iot_quiz_close">✕</button>' +
            '<div class="iot_quiz_header">' +
            '<h2>🎯 故宫知识问答</h2>' +
            '<p class="iot_quiz_sub">共 5 题，全部答对送你一个专属徽章！</p>' +
            '</div>' +
            '<div class="iot_quiz_body"></div>' +
            '</div>';
        document.body.appendChild(modal);

        var overlay = modal.querySelector(".iot_quiz_overlay");
        var closeBtn = modal.querySelector(".iot_quiz_close");
        var body = modal.querySelector(".iot_quiz_body");

        function openQuiz() {
            var shuffled = quizQuestions.slice().sort(function () {
                return Math.random() - 0.5;
            }).slice(0, 5);

            var current = 0;
            var score = 0;
            var answered = false;

            function renderQuestion() {
                answered = false;
                var q = shuffled[current];
                var optsHTML = "";
                var letters = ["A", "B", "C", "D"];
                q.opts.forEach(function (opt, i) {
                    optsHTML += '<div class="iot_quiz_opt" data-i="' + i + '">' +
                        '<span class="iot_quiz_opt_letter">' + letters[i] + '</span>' +
                        '<span class="iot_quiz_opt_text">' + opt + '</span>' +
                        '</div>';
                });

                body.innerHTML =
                    '<div class="iot_quiz_progress">' +
                    '<span>第 ' + (current + 1) + ' / ' + shuffled.length + ' 题</span>' +
                    '<div class="iot_quiz_bar"><div class="iot_quiz_bar_fill" style="width:' + ((current) / shuffled.length * 100) + '%"></div></div>' +
                    '</div>' +
                    '<h3 class="iot_quiz_q">' + q.q + '</h3>' +
                    '<div class="iot_quiz_opts">' + optsHTML + '</div>' +
                    '<div class="iot_quiz_feedback"></div>';
                var opts = body.querySelectorAll(".iot_quiz_opt");
                opts.forEach(function (el) {
                    el.addEventListener("click", function () {
                        if (answered) return;
                        answered = true;
                        var chosen = parseInt(this.getAttribute("data-i"));
                        var isCorrect = chosen === q.a;
                        if (isCorrect) score++;

                        opts.forEach(function (o) {
                            var oi = parseInt(o.getAttribute("data-i"));
                            if (oi === q.a) o.classList.add("iot_quiz_correct");
                            if (oi === chosen && !isCorrect) o.classList.add("iot_quiz_wrong");
                        });
                        var fb = body.querySelector(".iot_quiz_feedback");
                        fb.innerHTML = isCorrect
                            ? '<div class="iot_quiz_fb_correct">✅ 回答正确！</div>'
                            : '<div class="iot_quiz_fb_wrong">❌ 答错啦！正确答案是 ' + letters[q.a] + '：' + q.opts[q.a] + '</div>';
                        var btnText = (current + 1 >= shuffled.length) ? '查看结果 🏆' : '下一题 →';
                        setTimeout(function () {
                            fb.innerHTML += '<button class="iot_quiz_next">' + btnText + '</button>';
                            var nextBtn = fb.querySelector(".iot_quiz_next");
                            nextBtn.addEventListener("click", function () {
                                current++;
                                if (current >= shuffled.length) {
                                    showResult();
                                } else {
                                    renderQuestion();
                                }
                            });
                        }, 600);
                    });
                });
            }

            function showResult() {
                var medal = score === 5 ? "🏆 状元级" :
                    score >= 3 ? "🥈 优秀" : "🥉 加油";
                body.innerHTML =
                    '<div class="iot_quiz_result">' +
                    '<div class="iot_quiz_medal_badge">' +
                    '<img src="images/badge.jpg" alt="徽章">' +
                    '</div>' +
                    '<h3 class="iot_quiz_result_title">你真棒，送你一个徽章！</h3>' +
                    '<div class="iot_quiz_score">' +
                    '本次得分：<strong>' + score + ' / ' + shuffled.length + '</strong>' +
                    '<span class="iot_quiz_level">' + medal + '</span>' +
                    '</div>' +
                    '<button class="iot_quiz_restart">再来一次 ↻</button>' +
                    '</div>';

                body.querySelector(".iot_quiz_restart").addEventListener("click", function () {
                    openQuiz();
                });
            }

            modal.classList.add("iot_quiz_show");
            renderQuestion();
        }

        function closeQuiz() {
            modal.classList.remove("iot_quiz_show");
        }

        trigger.addEventListener("click", function (e) {
            e.preventDefault();
            openQuiz();
        });
        closeBtn.addEventListener("click", closeQuiz);
        overlay.addEventListener("click", closeQuiz);
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && modal.classList.contains("iot_quiz_show")) closeQuiz();
        });
    }

    initQuiz();

})();
