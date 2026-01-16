

const item1=[
    {  id:'1',
        item_image:'learningJS/m1.jpg',
       rating:{
        stars:4.5,
        overview:10,
       },
       companyname:'Radhe Radhe',
       item_name:'exclusive saree',
       currentprice:700,
       originalpice:1050,
       discount:42,
       returnPeriod:7,
       delivery_date:'1 jan 2025',
},

{  id:'2',
    item_image:'learningJS/m2.jpg',
    rating:{
     stars:3.9,
     overview:3,
    },
    companyname:'Levis',
    item_name:'Exclusive jeans for man',
    currentprice:791,
    originalpice:2399,
    discount:67,
    returnPeriod:7,
    delivery_date:'11 jan 2025',

},
{   id:'3',
    item_image:'learningJS/m3.jpg',
    rating:{
     stars:4.1,
     overview:2,
    },
    companyname:'To k yo Talkies',
    item_name:'Exclusive jeans for woman',
    currentprice:1049,
    originalpice:2499,
    discount:58,
    returnPeriod:7,
    delivery_date:'10 feb 2025',

},
{    id:'4',
    item_image:'learningJS/m5.jpg',
    rating:{
     stars:4.1,
     overview:1,
    },
    companyname:'H&M',
    item_name:'Girls Flard Baby Dress',
    currentprice:359,
    originalpice:399,
    discount:10,
    returnPeriod:7,
    delivery_date:'1 jan 2025',

},
{  id:'5',
    item_image:'learningJS/m4.jpg',
    rating:{
     stars:4.1,
     overview:4,
    },
    companyname:'H&M',
    item_name:'Exclusive suits for Boy',
    currentprice:599,
    originalpice:1999,
    discount:70,
    returnPeriod:7,
    delivery_date: '1 jan 2025',

},
{  id:'6',
    item_image:'learningJS/m6.jpg',
    rating:{
     stars:3.5,
     overview:9,
    },
    companyname:'VESHAM',
    item_name:'Boys kurta with pants',
    currentprice:648,
    originalpice:1099,
    discount:41,
    returnPeriod:7,
    delivery_date: '1 jan 2025'

},
{  id:'7',
    item_image:'learningJS/m7.jpg',
    rating:{
     stars:4.0,
     overview:9,
    },
    companyname:'Anaya',
    item_name:'kurtis sets',
    currentprice:359,
    originalpice:399,
    discount:10,
    returnPeriod:7,
    delivery_date: '1 jan 2025'

},
{  id:'8',
    item_image:'learningJS/m8.jpeg',
    rating:{
     stars:4.0,
     overview:9,
    },
    companyname:'Anaya',
    item_name:'kurtis sets',
    currentprice:359,
    originalpice:399,
    discount:10,
    returnPeriod:7,
    delivery_date: '1 jan 2025',

},
{  id:'9',
    item_image:'learningJS/m9.jpg',
    rating:{
     stars:4.0,
     overview:9,
    },
    companyname:'Anaya',
    item_name:'Round neck sweater for girl',
    currentprice:359,
    originalpice:399,
    discount:10,
    returnPeriod:7,
    delivery_date: '1 jan 2025',

},
{    id:'10',
    item_image:'learningJS/m10.jpg',
    rating:{
     stars:4.0,
     overview:1,
    },
    companyname:'Anaya',
    item_name:'Embroidered cotton Lehenga',
    currentprice:3590,
    originalpice:3990,
    discount:10,
    returnPeriod:7,
    delivery_date:'1 jan 2025',

},


];


function displayItemonpage(){ 

    let containerElement=document.querySelector('.image-container');
    
    if(containerElement==undefined){
        return;
    }
    
let innerHtml='';
item1.forEach(item =>{
            innerHtml +=`
            <div class="item-lists">
                <img src="${item.item_image}" alt="" style="width: 200px;height: 200px;">
                   <div class="rating" style=" font-whight: 600;">
                    ${item.rating.stars}⭐ | ${item.rating.overview}k
                   </div>
                    <div class="company-name" style="font-weight: 600;">${item.companyname}</div> 
                    <div class="item-name">&${item.item_name}</div>
                    <div class="price">
                        <span class="current-price" style="font-weight: 500;">₹${item.currentprice}</span>
                        <span class="original-price" style="font-size: small;">₹${item.originalpice}</span>
                        <span class="Discount" style="font-size: small; color: orange;">(${item.discount}% off)</span>
              </div>
              <button class="Add-to-Bag" style="background-color: rgb(223, 66, 113); width: 200px;height: 30px; border-radius: 6px; font-weight: 600; border-style: none; cursor: pointer;" onclick="addtobag(${item.id})";  ><i class="fa-solid fa-bag-shopping"></i> Add To Bag</button>
                     </div>`
            
        });

         containerElement.innerHTML= innerHtml;
    }
let itembag;
onload();

function onload(){
 let   itembagstr=localStorage.getItem('itembag');
   itembag=itembagstr ? JSON.parse(itembagstr): [];
    displayItemonpage();
    displaycount();


}
   function addtobag(itemId){
    itembag.push(itemId);
    localStorage.setItem('itembag',JSON.stringify(itembag));
    displaycount();
}
   function displaycount(){
       
          let displayItemcount=document.querySelector('.bag-count');
          if(itembag.length>0){
            displayItemcount.style.visibility='visible';
          displayItemcount.innerText=itembag.length;}
          else{
            displayItemcount.style.visibility='hidden';
          }
       
    }
    
   

    

    

     
   