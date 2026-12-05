var Easy = document.getElementById("easy");
var cuntry = document.getElementById("cuntry");
var title = document.getElementById("title");
var breef = document.getElementById("breef");
var e1 = document.getElementById("l1");
var e2 = document.getElementById("l2");
var e3 = document.getElementById("l3");
var e4 = document.getElementById("l4");
var e5 = document.getElementById("l5");
var e6 = document.getElementById("l6");
var e7 = document.getElementById("l7");
var e8 = document.getElementById("l8");
var e9 = document.getElementById("l9");
var list = [
  {
    mm: "hard",
    dd: "egypt",
    ss: " Salad",
    xx: "Classic salad with crispy romaine and creamy dressing",
    qq: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">1</span>1 large romaine lettuce',
    rr: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">2</span>1/2 cup Caesar dressing',
    tt: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center"style="width: 28px; height: 28px">3</span>1/2 cup parmesan cheese, shaved',
    uu: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">4</span>1 cup croutons',
    yy: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">5</span>2 anchovy fillets (optional)',
    ii: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">6</span>Lemon wedges',
    oo: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">7</span>Black pepper',
    pp: "",
    zz: "",
  },
  {
    mm: "hard",
    dd: "egypt",
    ss: "fool",
    xx: "Classic salad with crispy romaine and creamy dressing",
    qq: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">1</span>3 large eggplants, sliced',
    rr: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">2</span>500g ground lamb',
    tt: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center"style="width: 28px; height: 28px">3</span>400g canned tomatoes',
    uu: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">4</span>1 onion, diced',
    yy: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">5</span>3 cloves garlic, minced',
    ii: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">6</span>500ml béchamel sauce',
    oo: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">7</span>100g parmesan cheese',
    pp: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">8</span>Cinnamon and oregano',
    zz: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">9</span>Olive oil',
  },
  {
    mm: "easy",
    dd: "egypt",
    ss: "chechen friad",
    xx: "Classic salad with crispy romaine and creamy dressing",
    qq: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">1</span>400g chicken thighs, sliced',
    rr: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">2</span>1/2 cup teriyaki sauce',
    tt: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center"style="width: 28px; height: 28px">3</span>2 cups cooked rice',
    uu: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">4</span>1 broccoli head, florets',
    yy: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">5</span>1 carrot, julienned',
    ii: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">6</span>Sesame seeds',
    oo: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">7</span>Green onions, sliced',
    pp: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">8</span>1 tablespoon sesame oil',
    zz: "",
  },
  {
    mm: "hard",
    dd: "egypt",
    ss: "Caesar Salad",
    xx: "Classic salad with crispy romaine and creamy dressing",
    qq: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">1</span>500g chicken breast, sliced',
    rr: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">2</span>2 bell peppers, sliced',
    tt: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center"style="width: 28px; height: 28px">3</span>1 broccoli head, florets',
    uu: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">4</span>2 carrots, julienned',
    yy: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">5</span>3 tablespoons soy sauce',
    ii: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">6</span>2 tablespoons oyster sauces',
    oo: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">7</span>1 tablespoon sesame oil',
    pp: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">8</span>2 cloves garlic, minced',
    zz: '<span class="badge rounded-circle bg-warning d-flex align-items-center justify-content-center" style="width: 28px; height: 28px">9</span>Fresh ginger, grated',
  },
];
var ind = -1;
function tryAnother() {
  var randomindex;
  do{
    randomindex= Math.floor(Math.random() * list.length)
  } while (randomindex===ind)
  ind=randomindex
  Easy.innerHTML = list[randomindex].mm;
  cuntry.innerHTML = list[randomindex].dd;
  title.innerHTML = list[randomindex].ss;
  breef.innerHTML = list[randomindex].xx;
  e1.innerHTML = list[randomindex].qq;
  e2.innerHTML = list[randomindex].rr;
  e3.innerHTML = list[randomindex].tt;
  e4.innerHTML = list[randomindex].uu;
  e5.innerHTML = list[randomindex].yy;
  e6.innerHTML = list[randomindex].ii;
  e7.innerHTML = list[randomindex].oo;
  e8.innerHTML = list[randomindex].pp;
  e9.innerHTML = list[randomindex].zz;

}
