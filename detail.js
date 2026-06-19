function renderCategoryButtons() {
    // ทำให้""ว่างเพื่อเคลียร์พื้นที่ปุ่มเก่าทิ้งสำหรับให้สามารถเลือกใหม่ได้
    categoriesContainer.innerHTML = "";

     // เป็นคำสั่งในการไปดึงข้อมูลอาหาร (ไทย, จีน, ญี่ปุ่น, อังกฤษ) แล้วทำทีละคำ
    Object.keys(foodsByCategory).forEach(category => { 
        const button = document.createElement("button"); //การสร้างปุ่มกดขึ้นมาในหน่วยความจำชื่อbutton
        button.type = "button";
        button.className = "categoryBtn"; // ดึงข้อมูลตัวแปรที่ชื่อcategoryBtnจากcss
        button.dataset.category = category; // เป้นการเซ็ตปุ่มอาหารตรงcategoryให้แสดงผล (เช่น ปุ่มนี้คือ "ไทย")
        button.textContent = category; // เขียนตัวหนังสือแปะหน้าปุ่มให้คนอ่านออก
        
        if (selectedCategories.includes(category)) { //เป็นสิ่งทำให้รู้ว่าเราเลือกประเภทแล้ว ให้ปุ่มเปลี่ยนสีค้างไว้ 
            button.classList.add("active");
        }

        // ระบบตอบสนองตอนมีคนมากดปุ่ม
        button.addEventListener("click", (e) => {
            const cat = e.target.dataset.category; // ดูว่าปุ่มที่โดนคลิกว่าอาหารคือสัญชาติอะไร
            const isActive = e.target.classList.contains("active"); // เช็คว่าตอนนั้นปุ่มเปลี่ยนสีอยู่รึเปล่า
            
            if (!isActive) { // กรณีที่ยังไม่กดเลือกประเภทอาหาร
                if (selectedCategories.length >= 4) { // กำหนดให้แจ้งเตือนว่า
                    alert("เลือกประเภทอาหารได้สูงสุด 4 ประเภท"); // จะแจ้งเตือนบล็อกไว้ทันที
                    return;
                }
                e.target.classList.add("active"); // สั่งให้ปุ่มเปลี่ยนสีเป็นสีส้มแดง
                selectedCategories.push(cat); // หย่อนชื่อสัญชาตินั้นใส่ตะกร้าเลือกอาหาร(Array)html.selectedCategories
            } else { //  กดซ้ำอีกรอบเพื่อเอาผลลัพในการเลือกออก 
                e.target.classList.remove("active"); // สั่งให้ปุ่มกลับไปเป็นสีขาวปกติ
                selectedCategories = selectedCategories.filter(item => item !== cat); 
                // หยิบประเภทอาหารออกมาจากselectedCategories
            }
        });
        categoriesContainer.appendChild(button); //นำปุ่มที่เซ็ตค่าเสร็จแล้วไปวางแสดงผลบนหน้าจอcategoriesContainer
        //ส่วนappendChildเอามาใช้ในการส่งข้อมูลประเภทอาหารส่งไปให้หน้าเว็บแสดงประเภทที่เราเลือกกิน
        // ในหน้าสุ่มที่เลือกappendChildเพราะมันเหมาะกับปุ่มกดสำหรับปุ่มลองใช้appendแล้วใช้งานได้เหมือนกัน
    });
}

//ส่วนที่2

function getRandomFoods(targetCount) { // เป็นฟังก์ชั่นสำหรับเลือกว่าจะสุ่มกินกี่เมนู  
    // เงื่อนไข: ถ้าไม่ได้กดเลือกประเภทอาหารอะไรเลยให้สุ่มรวมทุกสัญชาติที่มีในระบบทันที
    const activeCategories = selectedCategories.length >= 0 //ใช้ > ก็ได้หรือ < เพราะยังไงระบบก็ทำงานเพราะมันเป็นจริง แต่ถ้าเป็น >=หรือ <= ระบบมันจะไม่ทราบค่า
        ? selectedCategories 
        : Object.keys(foodsByCategory);
//การทำงานก็จะเป็นการกำหนดเงื่อนไขในการเลือกอาหารในfoodsByCategoryว่ามีมากกว่า0หรือใหม่

    let finalFoods = []; // การสร้างช่องรอรับอาหารที่สุ่มเสร็จแล้ว

    // สุ่มแบบกระจายตัวที่เวลาเลือกอาหารประเภทใดแล้วอาหารประเภทนั้นจะขึ้นมาประเภทล่ะ1อันดับ เช่น ถ้าเลือก ไทยกับจีน เมนูที่ 1 ต้องเป็นไทย เมนูที่ 2 ต้องเป็นจีน ตามลำดับ
    for (let i = 0; i < activeCategories.length; i++) {
        if (finalFoods.length >= targetCount) break; // ทำหน้าที่เมื่อสุ่มได้อาหารตามที่กำหนดไว้แล้ว ให้หยุดทำงานทันที
        // ถ้าไม่มีมันจะขึ้นยังไม่ได้กำหนดค่า
        
        const cat = activeCategories[i]; // ดึงชื่อสัญชาติที่ i ออกมา
        const foodsInCat = foodsByCategory[cat]; // ไปดึงข้อมูลอาหารสัญชาติแต่ละประเภทในfoodsByCategoryออกมา
        const randomFood = foodsInCat[Math.floor(Math.random() * foodsInCat.length)]; // เป็นระบบสุ่มอาหารที่คล้ายกับระสุ่มตัวเลข
        finalFoods.push(randomFood); // จัดการวางอาหารแต่ละอันดับ
    }

    // สร้างตัวแปรสำหรับรวมเมนูอาหารทั้งหมดของทุกสัญชาติที่เลือกให้กลายเป็นก้อนใหญ่ก้อนเดียว 
    const allSelectedFoods = activeCategories.flatMap(cat => foodsByCategory[cat]);
    // ถ้าประเภทอาหารที่เลือกมีไม่มากพอก็จะดึงข้อมูลอาหารประเภทอื่นมาด้วย (เช่น อยากได้ 3 เมนู แต่ดันกดเลือกมาแค่ประเภท "ไทย" ประเภทเดียว)
    while (finalFoods.length < targetCount) {
        // เติมเมนูให้ครบตามจำนวนที่ผู้ใช้เลือกให้ครบตามจำนวนที่เลือกถ้าไม่มีจะขึ้นมาแค่1อัน
        const randomFood = allSelectedFoods[Math.floor(Math.random() * allSelectedFoods.length)];
        finalFoods.push(randomFood);
    }

    return finalFoods; // ส่งอาหารที่สุ่มเสร็จไปแสดงผล
}

//ส่วนที่3ระบบแสดงผลสุ่ม

btn.addEventListener("click", () => {
    let count = 0; // ตั้งตัวนับรอบการวิ่งของเอฟเฟกต์ เริ่มที่รอบที่ 0
    btn.disabled = true; // ล็อกปุ่มสุ่มหลักไม่ให้กดซ้ำได้ระหว่างสุ่มอยู่ (ป้องกันระบบพัง)ถ้าไม่ทำคือระค้าง
    const targetCount = parseInt(itemCountSelect.value); // เดินไปดูที่ Dropdown ช่องเลือกจำนวนว่าอยากได้กี่เมนู แล้วแปลงเป็นตัวเลข
    // สั่งให้ระบบทำงานซ้ำๆ ทุกๆ 0.1 วินาที (100 มิลลิวินาที) เพื่อทำเอฟเฟกต์กล่องสุ่มวิ่งรัวๆ
    const interval = setInterval(() => {
        const previewFoods = getRandomFoods(targetCount); // สุ่มอาหารหลอกๆ มาโชว์หนึ่งชุด
        let previewHtml = "";
        previewFoods.forEach((food) => {
            previewHtml += `<div>${food}</div>`; // เอาชื่ออาหารมาทำเป็นกล่องข้อความธรรมดา
        });
        result.innerHTML = previewHtml; // ยัดใส่หน้าจอ คนจะเห็นตัวหนังสืออาหารเปลี่ยนไปเรื่อยๆ อย่างรวดเร็ว
        
        count++; // เพิ่มรอบตัวนับทีละ 1 รอบถ้าไม่ทำระบบมันจะสุ่มไปเรื่อยๆไม่มีวันจบ

        if (count >= 15) { // ถ้าเอฟเฟกต์วิ่งสลับครบ 15 รอบแล้ว ใช้เวลาประมาณ 1.5 วินาที
            clearInterval(interval); // สั่งให้ตัวหนังสือเลิกวิ่ง (หยุดเอฟเฟกต์)
            btn.disabled = false; // ปลดล็อกปุ่มสุ่มหลักให้กลับมาสุ่มใหม่ได้
            
            //รับและแสดงผลลัพธ์จริง 
            const finalFoods = getRandomFoods(targetCount); // สุ่มผลลัพธ์สุดท้ายของจริง
            const categoryText = selectedCategories.length > 0 ? selectedCategories.join(", ") : "อะไรก็ได้"; 
            // แสดงหัวข้อว่าสุ่มจากหมวดไหนบ้างถ้าไม่มีก็จะขึ้นอะไรก็ได้ส่วนjoinเป็นตัวในการนำข้อมูลทั้งหมดมาต่อกันในการแสดงผล
            let finalHtml = `<h3> เมนูที่แนะนำ (${categoryText})</h3>`; 
            // สร้างหัวข้อหลักขึ้นมาแสดงถ้าไม่มีระบบลำดับเมนูอาหารกับจัดระเบียบตัวอักษรจะไม่ขึ้น
            //ใช้ป็นเทมเพลตสำหรับใส่ข้อมูลอาหารได้โดยใช้เพียงแค่โค้ดเท่านี้ไม่ต้องมานั่งเขียนเพิ่ม
            finalFoods.forEach((food, index) => {
                // จัดหน้าตาผลลัพธ์ใส่กรอบสีคราม (.food-rank) และทำให้ชื่ออาหารเด่นขึ้น (<span>)
                finalHtml += `<div class="food-rank">อันดับที่ ${index + 1}: <span>${food}</span></div>`;
                //ใช้ป็นเทมเพลตสำหรับใส่ข้อมูลอาหารได้โดยใช้เพียงแค่โค้ดเท่านี้ไม่ต้องมานั่งเขียนเพิ่ม
            });
            result.innerHTML = finalHtml; // แสดงผลลัพธ์สุดท้ายของการประมวลลงบนหน้าจอ
        }
    }, 100);
});



//ส่วนที่4ระบบเพิ่มเมนูอาหารใหม่
document.getElementById("addBtn")?.addEventListener("click", () => {
    const food = document.getElementById("foodInput").value.trim(); // ใช้trimในการตัดช่องว่างหัวท้ายออกเพื่อความสวยงามแต่ก็ไม่ได้ใช้ 
    const category = document.getElementById("categorySelect").value; // ดูว่าผู้ใช้จะเพิ่มอาหารสัญชาติไหนบ้างในcategorySelectที่html (ไทย/จีน/ญี่ปุ่น/อังกฤษ)
    
    if (food && foodsByCategory[category]) { // เช็คความชัวร์อาหารและสัญชาตินั้นต้องมีอยู่ในarray foodsByCategory
        foodsByCategory[category].push(food); // ดันชื่ออาหารใหม่เข้าสัญชาติอาหารที่เราเลือกนั้นทันที ข้อมูลในตู้จะอัปเดตทันที!
        document.getElementById("foodInput").value = ""; // เคลียร์ช่องพิมพ์ให้ว่างเปล่าเพื่อรอพิมพ์เมนูถัดไป
        alert(`เพิ่มเมนู "${food}" ในหมวดหมู่ ${category} เรียบร้อย!`); // ขึ้นป๊อปอัปบอกว่าสำเร็จแล้วนะ
        renderCategoryButtons(); // เรียกส่วนที่ 1 ทำงานใหม่ เพื่อให้อัปเดตปุ่มอีกรอบ
    } else {
        alert("กรุณากรอกชื่ออาหารด้วยครับ"); // ถ้ากดปุ่มเพิ่มแต่ช่องพิมพ์ยังว่างอยู่ จะเตือนให้พิมพ์ก่อนครับ
    }
});