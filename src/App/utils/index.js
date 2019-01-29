import $ from 'jquery';
window.$ =$

const scrollStatus = ()=>{
    var $win = $(window);

    return $win.scrollTop() === 0 ?
      0 : Math.round($win.height() + $win.scrollTop()) === Math.round($(document).height()) ?
      1 :
     -1
}

const onScroll = (callBack) =>{
    $( window ).scroll(callBack);
}

const offScroll = () => $(window).unbind('scroll');


const addBoxShaddow = (element) =>{
    $(element).css("-webkit-box-shadow", "0px 0px 3.5px 0px rgba(0,0,0,0.53)");
    $(element).css("-moz-box-shadow", "0px 0px 3.5px 0px rgba(0,0,0,0.53)");
    $(element).css("box-shadow", "0px 0px 3.5px 0px rgba(0,0,0,0.53)");
    $(element).css("transition", "box-shadow .2s ease-in-out");
}
const removeBoxShaddow = (element) =>{
    $(element).css("-webkit-box-shadow", "none");
    $(element).css("-moz-box-shadow", "none");
    $(element).css("box-shadow", "none");
    $(element).css("transition", "box-shadow .2s ease-in-out");
}

export {
    scrollStatus,
    onScroll,
    offScroll,
    addBoxShaddow,
    removeBoxShaddow
}