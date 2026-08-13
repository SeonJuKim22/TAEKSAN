///////////////////////////////////////////////////////////
/* checkbox checked */
$(function(){
	$(".checkbox-label").click(function(){
		var thisCheckd = $(this).find(".checkbox-obj").is(":checked");
		if(thisCheckd){
			$(this).addClass("checkbox-on");
		}else{
			$(this).removeClass("checkbox-on");
		}
	});
});
/* checkbox checked */
///////////////////////////////////////////////////////////


///////////////////////////////////////////////////////////
$(function(){

	// 게시판유형 폼 체크 - 140617
	$.brdValidation = function() {
		if($('#brdata_subject').is(this) && $.trim($('#brdata_subject').val()) == '') {
			alert("제목을 입력하세요.");
			$('#brdata_subject').focus();
			return false;
		} else if($('#brdata_name').is(this) && $.trim($('#brdata_name').val()) == '') {
			alert("이름을 입력하세요.");
			$('#brdata_name').focus();
			return false;
		} else if($('#spamKey').is(this) && $.trim($('#spamKey').val()) == '') {
			alert("인증번호를 입력하세요.");
			$('#spamKey').focus();
			return false;
		} else if($('#brdata_wd').is(this) && $.trim($('#brdata_wd').val()) == '') {
			alert("비밀번호를 입력하세요.");
			$('#brdata_wd').focus();
			return false;
		} else {
			$.submitContent();
		}
	};

	// Select
	var base_select = $("select.base-select");

	$(window).on('scroll',function(){
		$(base_select).prev().removeClass("js-active");
		$(base_select).removeClass("js-active");
	});

	base_select.on("click keypress",function(e){
		e.stopPropagation();
		if ((e.keyCode == 13)||(e.type == 'click')) {
			if ($(this).prev().hasClass("js-active")) {
				$(this).prev().removeClass("js-active");
				$(this).removeClass("js-active");
			} else {
				$(this).prev().addClass("js-active");
			$(this).addClass("js-active");
			}
		}
	});

	$("#wrap").on("click",function(){
		if ($(base_select).prev().hasClass("js-active")) $(base_select).prev().removeClass("js-active");
		if ($(base_select).hasClass("js-active")) $(base_select).removeClass("js-active");

	});

	base_select.change(function(){
		var base_select_name = $(this).children("option:selected").text();
		$(this).siblings("label").text(base_select_name).addClass('is-selected');
	});

});
///////////////////////////////////////////////////////////


$(function(){ // 2025.08.22 파일 미선택시 파일명 사라지게 수정
	// fileUploader
	var fileTarget = $('.base__fileup-file');

	fileTarget.on('change', function() {
		
    var filename = "";
		if (window.FileReader) { // 파일명 추출
      var file = $(this)[0].files;
      if (file.length)
			   filename = file[0].name;
		} else { // Old IE 파일명 추출
      if ($(this).val())
			  filename = $(this).val().split('/').pop().split('\\').pop();
		};

    var $fileNameEl = $(this).parent().siblings('.base__fileup-name');
    $fileNameEl.val(filename);

    if (filename != '') {
      $fileNameEl.addClass('is-active');
      $('.base__fileup-del').addClass('is-active');
    } else {
      $fileNameEl.removeClass('is-active');
      $('.base__fileup-del').removeClass('is-active');
    }
	});

	$('.base__fileup-del').on('click', function(e){
		var aaa = $(this).siblings().children('.base__fileup-file');
		$(this).removeClass('is-active');
		$(this).siblings('.base__fileup-name').removeClass('is-active');
		resetFormElement(aaa);
		return false;
	});
});

$(() => {
	if($('#select option:selected').val()!=''){
		var select_name = $('#select option:selected').text();
		$('#select').siblings("label").text(select_name).addClass('is-selected');
	}
})


///////////////////////////////////////////////////////////
/* FAQ */
$(() => {
	$('.faq-q').on("click", function() {
		let $this = $(this);
		$(".faq-a").slideUp();
		if ($this.parent().hasClass('is-active')) {
			$this.parent().removeClass('is-active');
		} else {
			$('.faq-item').removeClass('is-active');
			$this.parent().addClass('is-active');
			$this.next(".faq-a").slideDown();
		}
	});
});
/* FAQ */
///////////////////////////////////////////////////////////


///////////////////////////////////////////////////////////
/* radio Button 20220314 */
$(() => {
	$(".radio-label").click(function(){
		$(this).addClass("radio-on");
		$(this).parent().siblings().children().removeClass("radio-on");
	});
});
///////////////////////////////////////////////////////////