 $(document).ready(function(){


  $('.flexible').slick({
    dots: false,
  infinite: true,
  arrows: true,
 prevArrow: $('.prev'),

  nextArrow: $('.next'),


  autoplay: false,
  slidesToShow: 4,
  slidesToScroll: 1,
    responsive: [
    
    {
      breakpoint: 500,
      settings: {
        slidesToShow: 3,
      
      }
    }
  ]

  });
    
    $('.slick-video').slick({
     
  dots: false,
  infinite: false,
  arrows: false,
  autoplay: false,
  slidesToShow: 4,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 800,
      settings: {
        slidesToShow: 2,
        dots: true,
         appendDots: $('.custom-dots'),
  customPaging: function(slider, i) {
     return '<button class="dot"></button>';
  }
      }
    },
    {
      breakpoint: 500,
      settings: {
        slidesToShow: 1,
       dots: true,
         appendDots: $('.custom-dots'),
  customPaging: function(slider, i) {
     return '<button class="dot"></button>';
  }
      }
    }
  ]
});



$('.slick-review').slick({
  dots: true,
  infinite: true,
  arrows: false,
  autoplay: true,
  speed: 250,
  slidesToShow: 1,
  slidesToScroll: 1,
  dots: true,
         appendDots: $('.custom-dots1'),
  customPaging: function(slider, i) {
     return '<button class="dot"></button>';
  }

})

$('.play').click(function() {
 var videoSrc = $(this).data('video');

  var video = $('#video')[0];   

  video.src = videoSrc;
  $('body').css('overflow', 'hidden');

  $('.video-player').show();

  video.load();   // native method
  video.play(); 
});

$('.video-close').click(function() {
   $('.video-player').hide();
   $('body').css('overflow', 'auto');
  var video = $('#video')[0];
   video.pause();
})




$('.ques-head').click(function() {
  $(this)
    .closest('.ques')
    .find('.ans')
    .slideToggle();
})

$('.product-img').click(function() {
   let newSrc = $(this).find('img').attr('src');
  $('#main-img').attr('src', newSrc);
  $('.product-img').removeClass('active');
  $(this).addClass('active');
  
})





$('.hamburger').click(function () {
  $('.side-bar').toggleClass('active');
  $('body').toggleClass('sidebar-open');
  $('.overlay').show();
});


$('.overlay').click(function () {
  $('.side-bar').removeClass('active');
  $('body').removeClass('sidebar-open');
  $(this).hide();
});






  });