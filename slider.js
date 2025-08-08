    const swiper = new Swiper('.swiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: false,
      keyboard: true,
    });

    let allowScrollDown = false;
    let allowScrollUp = false;

    new fullpage('#fullpage', {
      autoScrolling: true,
      navigation: true,
      scrollHorizontally: true,
      onLeave: function(origin, destination, direction){
        if(origin.index === 1) {
          if(direction === 'down' && !allowScrollDown){
            if (!swiper.isEnd) {
              swiper.slideNext();
              return false;
            } else {
              allowScrollDown = true;
              return true;
            }
          }
          if(direction === 'up' && !allowScrollUp){
            if (!swiper.isBeginning) {
              swiper.slidePrev();
              return false;
            } else {
              allowScrollUp = true;
              return true;
            }
          }
        }
      },
      afterLoad: function(origin, destination, direction){
        if(destination.index === 1){
          swiper.on('reachEnd', () => {
            allowScrollDown = true;
          });
          swiper.on('reachBeginning', () => {
            allowScrollUp = true;
          });
          swiper.on('slideChange', () => {
            allowScrollDown = false;
            allowScrollUp = false;
          });
        }
      }
    });