
let Convenience_Fee=50;
let objectitems;
onload();

function onload(){
  bagitmes();
  displaybagitem();
displaysummery();



}
function displaysummery(){

  let summerycontsiner=document.querySelector('.bag-summary');
  let totalitem=objectitems.length;
  let totalMRP=0;
  let totalDiscount=0;

  objectitems.forEach(itembag=>{
    totalMRP+=itembag.originalpice;
    totalDiscount=itembag. originalpice-itembag.currentprice;
  })
  let finalprice=totalMRP - totalDiscount + Convenience_Fee;

    summerycontsiner.innerHTML=`
         <div class="bag-details-container">
         <div class="price-header">${totalitem} Items</div>
         <div class="price-item">
              <span class="price-item-tag">Total MRP</span>
              <span class="price-item-value">Rs${totalMRP}</span>
          </div>
         <div class="price-item">
             <span class="price-item-tag">Discount on MRP</span>
             <span class="price-item-value priceDetail-base-discount">-Rs${totalDiscount}</span>
         </div>
        <div class="price-item">
              <span class="price-item-tag">Convenience Fee</span>
              <span class="price-item-value">Rs ${Convenience_Fee}</span>
        </div> 
              <hr>
        <div class="price-footer">
                <span class="price-item-tag">Total Amount</span>
                <span class="price-item-value">Rs ${finalprice}</span>
        </div>
      </div>
      <button class="btn-place-order">
              <div class="css-xjhrni">PLACE ORDER</div>
      </button>`;
  
 
}
function bagitmes(){
  console.log(itembag);
  objectitems=itembag.map(itemId=>{
    for (let i=0;item1.length>i;i++){
      if(itemId==item1[i].id){
        return item1[i];
      }
    }
  });
  console.log(objectitems);

}
function displaybagitem(){
    let bagcontainer=document.querySelector('.bag-items-container');
    //bagcontainer.innerHTML;
    let innerHtml='';
    objectitems.forEach(bagitem => {
      innerHtml
      +=showingImage(bagitem);
      
    });
      bagcontainer.innerHTML=innerHtml;  
    }
  function showingImage(item){
    return `<div class="bag-item-container">
            <div class="item-left-part">
              <img class="bag-item-img" src="${item.item_image}">
            </div>
            <div class="item-right-part">
              <div class="company">${item. companyname}</div>
              <div class="item-name">${item. item_name}</div>
              <div class="price-container">
                <span class="current-price">Rs${item. currentprice}</span>
                <span class="original-price">Rs ${item.  originalpice} </span>
                <span class="discount-percentage">(${item. discount}% OFF)</span>
              </div>
              <div class="return-period">
                <span class="return-period-days">${item.returnPeriod} days</span> return available
              </div>
              <div class="delivery-details">
                Delivery by
                <span class="delivery=detais">${item.delivery_date}</span>
                   </div>
                 </div>

          
         <div class="remove-from-cart" onclick="removeitem(${item.id})">X</div>
                 
          </div>`;
  }
function removeitem(itemid){
  itembag=itembag.filter(bagids=>bagids!=itemid);
  localStorage.setItem('itembag',JSON.stringify(itembag));
  bagitmes();
  displaycount()
  displaybagitem();
  



}

   
