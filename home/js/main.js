$(function () {
	/* =================================================== */
	/* AOS ATTRIBUTE ===================================== */

	if (typeof AOS !== "undefined") {
		/* SOLUTIONS */
		$(".solution_sect .main_tit_box").attr({
			"data-aos": "fade-up",
			"data-aos-duration": "700",
		});

		$(".solution_sect .solution_tab_wrap").attr({
			"data-aos": "fade-up",
			"data-aos-duration": "700",
			"data-aos-delay": "120",
		});

		/* Swiper item에는 transform 충돌 때문에 AOS 적용 안 함 */
		$(".solution_sect .tab_cont").attr({
			"data-aos": "fade-up",
			"data-aos-duration": "850",
			"data-aos-delay": "220",
		});


		/* PARTNERS */
		$(".main-partners .sec-header").attr({
			"data-aos": "fade-up",
			"data-aos-duration": "700",
		});

		$(".main-partners .row-01").attr({
			"data-aos": "fade-left",
			"data-aos-duration": "900",
			"data-aos-delay": "120",
		});

		$(".main-partners .row-02").attr({
			"data-aos": "fade-right",
			"data-aos-duration": "900",
			"data-aos-delay": "220",
		});


		/* NOW */
		$(".main-now .now-header").attr({
			"data-aos": "fade-up",
			"data-aos-duration": "700",
		});

		$(".main-now .now-list li").each(function (index) {
			$(this).attr({
				"data-aos": "fade-up",
				"data-aos-duration": "650",
				"data-aos-delay": index * 80,
			});
		});

		$(".main-now .now-card").each(function (index) {
			$(this).attr({
				"data-aos": "fade-up",
				"data-aos-duration": "700",
				"data-aos-delay": index * 100,
			});
		});


		/* AOS INIT */
		AOS.init({
			once: true,
			offset: 80,
			duration: 700,
			easing: "ease-out-cubic",
			anchorPlacement: "top-bottom",
		});
	}


	/* =================================================== */
	/* SPLITTING ========================================= */

	if (typeof Splitting !== "undefined") {
		Splitting();
	}


	/* =================================================== */
	/* MAIN VISUAL ======================================= */
	
	const $visualImg = $(".visual-slick");
	const $visualTxt = $(".visual-txt-slick");
	
	if ($visualImg.length && $visualTxt.length) {
		$visualImg.slick({
			arrows: false,
			dots: true,
			appendDots: $(".visual-dot"),
			fade: true,
			speed: 900,
			autoplay: true,
			autoplaySpeed: 5000,
			pauseOnHover: false,
			pauseOnFocus: false,
			asNavFor: ".visual-txt-slick",
		});
	
		$visualTxt.slick({
			arrows: false,
			dots: false,
			fade: true,
			speed: 800,
			draggable: false,
			swipe: false,
			adaptiveHeight: true,
			asNavFor: ".visual-slick",
		});
	
	
		/* 텍스트 모션 */
		function visualTextMotion(index) {
			$(".visual-txt-slide")
				.removeClass("is-active")
				.eq(index)
				.addClass("is-active");
		}
	
	
		/* 최초 실행 */
		visualTextMotion(0);
	
	
		/* 슬라이드 변경 전 */
		$visualImg.on("beforeChange", function () {
			$(".visual-txt-slide").removeClass("is-active");
		});
	
	
		/* 슬라이드 변경 후 */
		$visualImg.on("afterChange", function (event, slick, currentSlide) {
			visualTextMotion(currentSlide);
		});
	}

	/* =================================================== */
	/* SOLUTIONS & R&D =================================== */

	const $solutionTab = $(".solution_sect .tab");

	if ($(".solution-swiper").length && typeof Swiper !== "undefined") {
		/* pagination이 없을 때만 생성 */
		if (!$(".solution-pagination").length) {
			$(".solution-swiper").after(
				'<div class="solution-pagination"></div>'
			);
		}


		const solutionSwiper = new Swiper(".solution-swiper", {
			slidesPerView: "auto",
			centeredSlides: true,
			loop: true,
			speed: 700,
			spaceBetween: 0,

			navigation: {
				prevEl: ".solution_sect .swiper_btn.prev",
				nextEl: ".solution_sect .swiper_btn.next",
			},

			pagination: {
				el: ".solution-pagination",
				clickable: true,
			},

			on: {
				init: function () {
					setSolutionTab(this.realIndex);
				},

				slideChange: function () {
					setSolutionTab(this.realIndex);
				},
			},
		});


		/* 활성 탭 변경 */
		function setSolutionTab(index) {
			$solutionTab
				.removeClass("active")
				.attr("aria-selected", "false")
				.eq(index)
				.addClass("active")
				.attr("aria-selected", "true");
		}


		/* 탭 클릭 → 슬라이드 이동 */
		$solutionTab.on("click", function () {
			const index = Number($(this).data("slide"));

			solutionSwiper.slideToLoop(index);
		});
	}


	/* =================================================== */
	/* PARTNERS ========================================== */
	
	$(".partner-row").each(function () {
		const $row = $(this);
		const $track = $row.find(".partner-track");
		const $group = $track.find(".partner-group").first();
	
		if (!$group.length) return;
	
	
		/* ================================================= */
		/* 중복 초기화 방지 */
	
		if ($row.data("partner-init")) return;
	
		$row.data("partner-init", true);
	
	
		/* ================================================= */
		/* 동일 그룹 복제 */
	
		const $clone = $group.clone();
	
		$clone
			.attr("aria-hidden", "true")
			.addClass("is-clone");
	
		$clone.find("img").attr("alt", "");
	
		$track.append($clone);
	
	
		/* ================================================= */
		/* 변수 */
	
		let position = 0;
		let animationId = null;
		let lastTime = null;
		let isPaused = false;
	
		/*
		 * px / second
		 *
		 * 15  매우 느림
		 * 20  느림
		 * 25  추천
		 * 30  조금 빠름
		 */
		const speed = 25;
	
		const isReverse = $row.hasClass("row-02");
	
	
		/* ================================================= */
		/* WIDTH */
	
		function getGroupWidth() {
			return $group.outerWidth(true);
		}
	
	
		/* ================================================= */
		/* POSITION RESET */
	
		function setInitialPosition() {
			const groupWidth = getGroupWidth();
	
			if (!groupWidth) return;
	
			if (isReverse) {
				position = -groupWidth;
			} else {
				position = 0;
			}
	
			$track.css(
				"transform",
				`translate3d(${position}px, 0, 0)`
			);
		}
	
	
		/* ================================================= */
		/* ROLLING */
	
		function rolling(time) {
			if (isPaused) {
				animationId = null;
				lastTime = null;
				return;
			}
	
			if (!lastTime) {
				lastTime = time;
			}
	
			const delta = (time - lastTime) / 1000;
			const groupWidth = getGroupWidth();
	
			lastTime = time;
	
			if (!groupWidth) {
				animationId = requestAnimationFrame(rolling);
				return;
			}
	
	
			/* 1열 : 오른쪽 → 왼쪽 */
			if (!isReverse) {
				position -= speed * delta;
	
				if (position <= -groupWidth) {
					position += groupWidth;
				}
			}
	
	
			/* 2열 : 왼쪽 → 오른쪽 */
			else {
				position += speed * delta;
	
				if (position >= 0) {
					position -= groupWidth;
				}
			}
	
	
			$track.css(
				"transform",
				`translate3d(${position}px, 0, 0)`
			);
	
			animationId = requestAnimationFrame(rolling);
		}
	
	
		/* ================================================= */
		/* PLAY */
	
		function play() {
			if (animationId || isPaused) return;
	
			lastTime = null;
			animationId = requestAnimationFrame(rolling);
		}
	
	
		/* ================================================= */
		/* PAUSE */
	
		function pause() {
			if (animationId) {
				cancelAnimationFrame(animationId);
				animationId = null;
			}
	
			lastTime = null;
		}
	
	
		/* ================================================= */
		/* HOVER / FOCUS */
	
		$row.on("mouseenter focusin", function () {
			isPaused = true;
			pause();
		});
	
	
		$row.on("mouseleave focusout", function (event) {
			/*
			 * focus가 row 내부 요소로 이동하는 경우
			 * 다시 실행시키지 않음
			 */
			if (
				event.type === "focusout" &&
				$.contains(this, event.relatedTarget)
			) {
				return;
			}
	
			isPaused = false;
			play();
		});
	
	
		/* ================================================= */
		/* RESIZE */
	
		let resizeTimer;
	
		$(window).on("resize.partner", function () {
			clearTimeout(resizeTimer);
	
			resizeTimer = setTimeout(function () {
				const groupWidth = getGroupWidth();
	
				if (!groupWidth) return;
	
	
				/*
				 * 현재 위치를 새로운 groupWidth 범위 안으로 보정
				 */
				if (!isReverse) {
					position = position % groupWidth;
	
					if (position > 0) {
						position -= groupWidth;
					}
				} else {
					position = position % groupWidth;
	
					if (position >= 0) {
						position -= groupWidth;
					}
				}
	
				$track.css(
					"transform",
					`translate3d(${position}px, 0, 0)`
				);
			}, 150);
		});
	
	
		/* ================================================= */
		/* 브라우저 탭 비활성화 */
	
		$(document).on("visibilitychange.partner", function () {
			if (document.hidden) {
				pause();
			} else if (!isPaused) {
				play();
			}
		});
	
	
		/* ================================================= */
		/* INIT */
	
		setInitialPosition();
		play();
	});
});