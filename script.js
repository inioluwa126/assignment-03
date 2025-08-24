function totalClick(click) {
    let totalClick = document.getElementById('totalClicks');
    let sumvalue = parseInt(totalClicks.innerText) + click;
    console.log(sumvalue + click);
totalClick.innerText = sumvalue

if(sumvalue < 0) {
    totalClick.innerText = 0;
}
if(click=== 0) {
    totalClick.innerText = 0;
}
}