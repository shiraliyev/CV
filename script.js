const $ = id => document.getElementById(id);

window.onload = () => {
    addEd();
    addJob();
    addCert();
    addComp();
};

// Dinamik PDF adı funksiyası
function printCV() {
    const userName = $('inName').value || 'Namized';
    const originalTitle = document.title;
    
    // Sənədin adını müvəqqəti dəyişirik (PDF adı üçün)
    document.title = userName + " - CV";
    
    window.print();
    
    // Çapdan sonra orijinal adı geri qaytarırıq
    setTimeout(() => {
        document.title = originalTitle;
    }, 100);
}

function getDots(val) {
    val = Number(val) || 0;
    let html = '<div class="dots">';
    for (let i = 1; i <= 5; i++) {
        html += `<div class="dot ${i <= val ? 'active' : ''}"></div>`;
    }
    return html + '</div>';
}

function update() {
    $('outNameMain').innerText = $('inName').value || 'AD SOYAD';
    
    const email = $('inEmail').value;
    const phone = $('inPhone').value;
    
    $('outEmail').innerHTML = email ? `<a href="mailto:${email}">${email}</a>` : '';
    $('outPhone').innerHTML = phone ? `<a href="tel:${phone.replace(/\s/g, '')}">${phone}</a>` : '';
    
    $('outAddr').innerText = $('inAddr').value;

    const bday = `${$('inDay').value}.${$('inMonth').value}.${$('inYear').value}`;
    $('outBday').innerText = (bday.length > 5) ? bday : '';

    $('outTarget').innerText = $('inTarget').value;
    $('outAbout').innerText = $('inAbout').value;

    // Təhsil
    let eduHTML = '';
    document.querySelectorAll('.ed-item').forEach(g => {
        const start = g.querySelector('.edStart').value;
        const end = g.querySelector('.edEnd').value;
        const deg = g.querySelector('.edDegree').value;
        const n = g.querySelector('.edName').value;
        const f = g.querySelector('.edFaculty').value;
        if (n) {
            eduHTML += `
            <div class="timeline-item">
                <div class="date">${start} - ${end || 'davam edir'}</div>
                <div class="title">${deg} - ${n}</div>
                <div class="desc">İxtisas: ${f}</div>
            </div>`;
        }
    });
    $('outEducation').innerHTML = eduHTML;

    // İş Təcrübəsi
    let jobHTML = '';
    document.querySelectorAll('.job-item').forEach(g => {
        const startDay = g.querySelector('.jsDay').value;
        const startMonth = g.querySelector('.jsMonth').value;
        const startYear = g.querySelector('.jsYear').value;
        const isCurrent = g.querySelector('.jCurrent').checked;
        
        let endStr = 'Hazırda';
        if (!isCurrent) {
            const endDay = g.querySelector('.jeDay').value;
            const endMonth = g.querySelector('.jeMonth').value;
            const endYear = g.querySelector('.jeYear').value;
            endStr = (endDay && endMonth && endYear) ? `${endDay}.${endMonth}.${endYear}` : '';
        }

        const comp = g.querySelector('.jobComp').value;
        const pos = g.querySelector('.jobPos').value;
        const startStr = (startDay && startMonth && startYear) ? `${startDay}.${startMonth}.${startYear}` : '';

        if (comp || pos) {
            jobHTML += `
            <div class="timeline-item">
                <div class="date">${startStr} — ${endStr}</div>
                <div class="title" style="text-transform: uppercase;">${comp}</div>
                <div class="desc">${pos}</div>
            </div>`;
        }
    });
    $('outJobs').innerHTML = jobHTML;

    // Sertifikatlar - Nöqtəsiz və Səliqəli
    let certHTML = '';
    document.querySelectorAll('.certIn').forEach(i => {
        if (i.value) certHTML += `<li>${i.value}</li>`;
    });
    $('outCert').innerHTML = certHTML;

    // Kompüter bilikləri
    let compHTML = '';
    document.querySelectorAll('.compIn').forEach(i => {
        if (i.value) compHTML += `<li>${i.value}</li>`;
    });
    $('outComp').innerHTML = compHTML;

    $('outSkills').innerHTML = `
        <div class="dot-row">Analitik düşüncə ${getDots($('sk1').value)}</div>
        <div class="dot-row">Stresə davamlılıq ${getDots($('sk2').value)}</div>
        <div class="dot-row">Komandada işləmə ${getDots($('sk5').value)}</div>
        <div class="dot-row">Məsuliyyət ${getDots($('sk6').value)}</div>`;

    $('outLangs').innerHTML = `
        <div class="dot-row">Azərbaycan dili ${getDots($('sk7').value)}</div>
        <div class="dot-row">İngilis dili ${getDots($('sk3').value)}</div>
        <div class="dot-row">Rus dili ${getDots($('sk4').value)}</div>`;
}

function addEd() {
    const div = document.createElement('div');
    div.className = 'inner-group ed-item';
    div.innerHTML = `
        <button class="remove-btn" onclick="this.parentElement.remove();update()">X</button>
        <select class="edDegree">
            <option value="Bakalavr">Bakalavr</option>
            <option value="Magistr">Magistr</option>
            <option value="Doktorantura">Doktorantura</option>
        </select>
        <div style="display: flex; gap: 5px; margin-bottom: 8px;">
            <input type="number" class="edStart" placeholder="Giriş ili">
            <input type="number" class="edEnd" placeholder="Bitiş ili">
        </div>
        <input class="edName" placeholder="Müəssisə">
        <input class="edFaculty" placeholder="İxtisas">
    `;
    $('edInputs').appendChild(div);
}

function addJob() {
    const div = document.createElement('div');
    div.className = 'inner-group job-item';
    div.innerHTML = `
        <button class="remove-btn" onclick="this.parentElement.remove();update()">X</button>
        <p style="font-size:11px; margin:5px 0; color:#666;">Giriş tarixi:</p>
        <div style="display: flex; gap: 3px; margin-bottom: 8px;">
            <input type="number" class="jsDay" placeholder="G">
            <input type="number" class="jsMonth" placeholder="A">
            <input type="number" class="jsYear" placeholder="İl">
        </div>
        <p style="font-size:11px; margin:5px 0; color:#666;">Bitiş tarixi:</p>
        <div class="end-date-group" style="display: flex; gap: 3px; margin-bottom: 8px;">
            <input type="number" class="jeDay" placeholder="G">
            <input type="number" class="jeMonth" placeholder="A">
            <input type="number" class="jeYear" placeholder="İl">
        </div>
        <label class="current-work-label">
            <input type="checkbox" class="jCurrent" onchange="toggleEndDate(this)"> Hazırda çalışıram
        </label>
        <input class="jobComp" placeholder="Şirkət" style="margin-top:12px;">
        <input class="jobPos" placeholder="Vəzifə">
    `;
    $('jobInputs').appendChild(div);
}

function toggleEndDate(cb) {
    const group = cb.parentElement.previousElementSibling;
    if(cb.checked) {
        group.style.opacity = "0.3";
        group.style.pointerEvents = "none";
        group.querySelectorAll('input').forEach(i => { i.disabled = true; i.value = ''; });
    } else {
        group.style.opacity = "1";
        group.style.pointerEvents = "auto";
        group.querySelectorAll('input').forEach(i => i.disabled = false);
    }
    update();
}

function addCert() {
    const wrap = document.createElement('div');
    wrap.style.display = 'flex'; wrap.style.marginBottom = '5px';
    wrap.innerHTML = `<input class="certIn" placeholder="Sertifikat adı" style="flex:1; margin-bottom:0;"><button class="remove-btn" onclick="this.parentElement.remove();update()" style="margin-left:5px">X</button>`;
    $('certInputs').appendChild(wrap);
}

function addComp() {
    const wrap = document.createElement('div');
    wrap.style.display = 'flex'; wrap.style.marginBottom = '5px';
    wrap.innerHTML = `<input class="compIn" placeholder="Proqram" style="flex:1; margin-bottom:0;"><button class="remove-btn" onclick="this.parentElement.remove();update()" style="margin-left:5px">X</button>`;
    $('compInputs').appendChild(wrap);
}

$('inPhoto').onchange = e => {
    const file = e.target.files[0];
    if (file) {
        const r = new FileReader();
        r.onload = () => $('outPhoto').src = r.result;
        r.readAsDataURL(file);
    }
};

document.addEventListener('input', update);