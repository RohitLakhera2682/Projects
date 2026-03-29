 document.addEventListener("DOMContentLoaded", function () {

  const p = document.querySelectorAll('.head, .expand');
  
  p.forEach((header) => {
    header.addEventListener('click',function() {
      const acc = this.closest('.science-card').find('.card_desc');
      if(acc.style.display != 'none') {
        acc.style.display = 'none';
      } else {
        acc.style.display = 'block';
      }
    })
  })
    const product_acc = document.querySelectorAll(".product-acc-head");


    product_acc.forEach((header) => {
      header.addEventListener("click", function () {

        const accordion = this.closest(".product-acc");
        const content = accordion.querySelector(".product-acc-desc");
        const icon = accordion.querySelector(".plus");


        if (content.style.display === "block") {
          content.style.display = "none";
          icon.textContent = "+";
        } else {
          content.style.display = "block";
          icon.textContent = "−";
        }
      })
    });




    const accHeaders = document.querySelectorAll(".acc-header");
    


    accHeaders.forEach((header) => {
      header.addEventListener("click", function () {

        const accordion = this.closest(".accordian");
        const content = accordion.querySelector(".acc-content");
        const icon = accordion.querySelector(".acc-icon");

        

        
        if (content.style.display === "block") {
          content.style.display = "none";
          icon.textContent = "+";
        } else {
          content.style.display = "block";
          icon.textContent = "−";
        }

      });
    });

   const varients = document.querySelectorAll(".varient");
const prevPrice = document.querySelector(".prev-price");
const currPrice = document.querySelector(".curr-price");
const subDiscount = document.querySelector(".sub-discount");

const subscribe = document.querySelectorAll(".subscribe");

subscribe.forEach((sub) => {
  sub.addEventListener("click", function () {
    subscribe.forEach(s => s.classList.remove('active'));
    sub.classList.add('active');
    const features = sub.querySelector('.features');
    if(features) {
      features.style.display = 'block';
    }
    else {
      document.querySelector('.features').style.display= 'none';
    }
    
  })
});


varients.forEach((vari) => {
  vari.addEventListener("click", function () {

    // Remove active
    varients.forEach((v) => v.classList.remove("active"));
    this.classList.add("active");

    // Get data
    const newPrice = this.dataset.price;
    const oldPrice = this.dataset.oldprice;
    const discount = this.dataset.discount;
    

    // Update prices
    currPrice.textContent = "$" + newPrice;

    if (oldPrice !== '0') {
      prevPrice.textContent = "$" + oldPrice;
      prevPrice.style.display = "inline";
    } else {
      prevPrice.style.display = "none";
    }

    // Update discount
    if (discount ) {
      subDiscount.textContent = discount + " OFF";
      subDiscount.style.display = "inline";
    } else {
      subDiscount.style.display = "none";
    }

  });
});


  

  });