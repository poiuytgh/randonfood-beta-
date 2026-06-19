const foodsByCategory = {
  ไทย: [
    "ผัดกะเพรา","ข้าวมันไก่","ผัดไทย","ก๋วยเตี๋ยว","ส้มตำ","ชาบู","โรตี","หมูกรอบ",
    "ไก่ย่าง","หมูปิ้ง","ไก่ทอด","แกงพะแนง","ปลาทอด","ทอดมันกุ้ง","กุ้งอบวุ้นเส้น","ต้มยำทะเล","ข้าวคลุกกะปิ","ปลาดุกผัดพริกขิง","น้ำพริกกะปิ"
    ,"แกงเทโพหมูสามชั้น","ต้มข่าไก่","ปลากระพงทอดน้ำปลา","ลาบหมู","ปลาทูผัดพริกเกลือ","ข้าวมันไก่","ปลากะพงนึ่งซีอิ๊ว"
  ],
  จีน: ["ข้าวไข่เจียว","เกี๊ยว","ลูกชิ้นหมู","หมูเปรี้ยวหวาน","ราดหน้า","ซาลาเปา","หมาล่า","ปลาท่องโก๋","โจ๊ก", "เป็ดย่าง"
, "ขนมจีบหมู", "เนื้อตุ๋นฮ่องกง", "เนื้อตุ๋นยาจีน", "ขนมเข่ง", "โกยซีหมี่", "บ๊ะจ่าง", "ฮะเก๋า", "กระเพาะปลา", "ขนมผักกาด", "ชาบูหม่าล่า", "เป็ดปักกิ่ง"
, " สามชั้นตุ๋นผักกาดแห้ง", "เต้าหู้ผัดเสฉวน", "ไก่จ๊อ", "หมูทอดซอสเปรี้ยวหวาน", "ผัดมังสวิรัติ", "ผัดหมี่ซั่ว", "เสี่ยวหลงเปา", "ติ่มซำ ", "วุ้นเส้นเลือดเป็ด", "ตันตันเมี่ยน(บะหมี่เสฉวน)", "เป็ดตุ๋นเกาลัด"

  ],

  ญี่ปุ่น: ["ซูชิ", "ราเมง", "เทมปุระ", "อุด้ง", "ทงคัตสึ", "แกงกะหรี่", "ข้าวหน้าไก่และไข่"
    , "ทาโกะยากิ", "ไก่ทอดคาราอาเก", "เนื้อย่าง", "เทมปูระ", "ข้าวหน้าปลาไหล","สุกี้", "ไข่ตุ๋น", "ข้าวปั้น"

  ],
  อังกฤษ: ["เครป", "สเต็ก", "เบอร์เกอร์", "เฟรนช์ฟรายส์", "แมคโดนัลด์", "KFC"
    , "สปาเกตตี้", "ซี่โครงย่าง", "มันบด", "ล็อบสเตอร์อบชีส", "สตูว์เนื้อสัตว์", "แซนวิส", "พาสต้า",
     "ออมเลต", "มักกะโรนี", "Ratatouille", "พิซซ่า", "ไส้กรอกรมควัน", "ลาซานญ่า", "ขาหมูเยอรมัน"
  ],
};

let selectedCategories = []; 

const result = document.getElementById("foodResult");
const btn = document.getElementById("randomBtn");
const categoriesContainer = document.getElementById("categories");
const itemCountSelect = document.getElementById("itemCountSelect"); // ตัวเลือกจำนวนเมนู

// สร้างปุ่มประเภทอาหารอัตโนมัติ
function renderCategoryButtons() {
    categoriesContainer.innerHTML = "";
    Object.keys(foodsByCategory).forEach(category => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "categoryBtn";
        button.dataset.category = category;
        button.textContent = category;
        
        if (selectedCategories.includes(category)) {
            button.classList.add("active");
        }

        button.addEventListener("click", (e) => {
            const cat = e.target.dataset.category;
            const isActive = e.target.classList.contains("active");
            if (!isActive) {
                e.target.classList.add("active");// สั่งให้ปุ่มเปลี่ยนสีเวลากดเมื่อกดแล้วactiveข้อมูลจะกลายเป็นไม่เท่ากับแทน
                selectedCategories.push(cat);
                //เอาระบบแจ้งเตือนเวลาไม่เลือกออก ไม่ได้ใช้ทำตามเงื่อนไขยังไงก็ไม่ขึ้น
            } else {
                e.target.classList.remove("active");//ยกเลิกการเปลี่ยนสีเวลากด
                selectedCategories = selectedCategories.filter(item => item !== cat);//จะทำการยกการเลือกถ้า !ไม่ทำกับตัวแปรcat
            }
        });
        categoriesContainer.appendChild(button);
    });
}

renderCategoryButtons();
//ฟังก์ชันสุ่มอาหารตามประเภทที่เลือกและจำนวนเมนูที่ต้องการ
function getRandomFoods(targetCount) {
    // ถ้าไม่ได้เลือกเลย = สุ่มจากทุกหมวดหมู่ที่มี
    const activeCategories = selectedCategories.length > 0 ? selectedCategories 
        : Object.keys(foodsByCategory);//เป็นการกำหนดเงื่อนไขในการเลือกอาหารในfoodsByCategoryว่ามีมากกว่า0หรือใหม่
    let finalFoods = [];// การสร้างช่องรอรับอาหารที่สุ่มเสร็จแล้ว
    // ดึงอาหารจากหมวดหมู่ที่เลือกแบบกระจายเพิ่มขึ้นทีล่ะ1
    for (let i = 0; i < activeCategories.length; i++) {
        if (finalFoods.length >= targetCount) break; // ครบตามจำนวนที่เลือกแล้วให้หยุดถ้าไม่มีมันจะขึ้นยังไม่ได้กำหนดค่า
        
        const cat = activeCategories[i];
        const foodsInCat = foodsByCategory[cat];
        const randomFood = foodsInCat[Math.floor(Math.random() * foodsInCat.length)];
        finalFoods.push(randomFood);
    }
    // รวมอาหารทั้งหมดจากหมวดหมู่ที่เลือก เพื่อใช้สุ่มเติมในส่วนที่ยังไม่เต็ม
    const allSelectedFoods = activeCategories.flatMap(cat => foodsByCategory[cat]);
    // เติมเมนูให้ครบตามจำนวนที่ผู้ใช้เลือกให้ครบตามจำนวนที่เลือกถ้าไม่มีจะขึ้นมาแค่1อัน
    while (finalFoods.length < targetCount) {
        const randomFood = allSelectedFoods[Math.floor(Math.random() * allSelectedFoods.length)];
        finalFoods.push(randomFood);
    }

    return finalFoods;
}

// ระบบแสดงผลสุ่ม
btn.addEventListener("click", () => {
    let count = 0;
    btn.disabled = true; 
    // ดึงจำนวนเมนูที่ผู้ใช้เลือก ณ ตอนนั้น (แปลงเป็นตัวเลข)
    const targetCount = parseInt(itemCountSelect.value); 
    const interval = setInterval(() => {
        // เอฟเฟกต์ระหว่างสุ่ม
        const previewFoods = getRandomFoods(targetCount);
        let previewHtml = "";
        previewFoods.forEach((food) => {
            previewHtml += `<div>${food}</div>`;
        });
        result.innerHTML = previewHtml;
        count++;
        if (count >= 15) {
            clearInterval(interval);
            btn.disabled = false; 
            // ปลดล็อกปุ่มสุ่มหลักให้กลับมาสุ่มใหม่ได้หลังจากสุ่มเสร็จแล้ว
            const finalFoods = getRandomFoods(targetCount); // สุ่มผลลัพธ์สุดท้ายที่แท้จริง
            const categoryText = selectedCategories.length > 0 ? selectedCategories.join(", ") : "อะไรก็ได้";
            let finalHtml = `<h3> เมนูที่แนะนำ (${categoryText})</h3>`;
            finalFoods.forEach((food, index) => {
                finalHtml += `<div class="food-rank">อันดับที่ ${index + 1}: <span>${food}</span></div>`;
            });
            result.innerHTML = finalHtml;
        }
    }, 100);
});

//  ระบบเพิ่มเมนูอาหารใหม่
document.getElementById("addBtn")?.addEventListener("click", () => {
    const food = document.getElementById("foodInput").value;
    const category = document.getElementById("categorySelect").value;
    
    if (food && foodsByCategory[category]) {
        foodsByCategory[category].push(food);
        document.getElementById("foodInput").value = "";
        alert(`เพิ่มเมนู "${food}" ในหมวดหมู่ ${category} เรียบร้อย!`);
        renderCategoryButtons();
    } else {
        alert("กรุณากรอกชื่ออาหารด้วยครับ");
    }
});

//testjoin
let fruits = ['Apple', 'Banana', 'Cherry'];
let resalt = fruits.join(); // "Apple,Banana,Cherry"
console.log(resalt);