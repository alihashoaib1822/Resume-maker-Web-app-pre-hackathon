// ===== Local Storage Keys =====
const usersKey = 'resumeUsers';
const resumesKey = 'resumeData';
const loggedInKey = 'loggedInUser';

// ===== Signup =====
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', function(e){
        e.preventDefault();
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const pass = document.getElementById('signupPassword').value;
        const cpass = document.getElementById('signupConfirmPassword').value;

        if(!name || !email || !pass || !cpass){
            alert('All fields required!');
            return;
        }

        if(pass !== cpass){
            alert('Passwords do not match!');
            return;
        }

        let users = JSON.parse(localStorage.getItem(usersKey)) || [];
        if(users.find(u => u.email === email)){
            alert('Email already exists!');
            return;
        }

        users.push({name,email,password:pass});
        localStorage.setItem(usersKey, JSON.stringify(users));
        alert('Signup successful! You can login now.');
        signupForm.reset();
    });
}

// ===== Login =====
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e){
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const pass = document.getElementById('loginPassword').value;

        let users = JSON.parse(localStorage.getItem(usersKey)) || [];
        const user = users.find(u => u.email === email && u.password === pass);

        if(user){
            localStorage.setItem(loggedInKey, JSON.stringify(user));
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid email or password!');
        }
    });
}

// ===== Dashboard =====
const logoutBtn = document.getElementById('logoutBtn');
if(logoutBtn){
    const user = JSON.parse(localStorage.getItem(loggedInKey));
    if(!user) window.location.href='index.html';
    document.getElementById('userName').innerText = user.name;

    logoutBtn.addEventListener('click', ()=>{
        localStorage.removeItem(loggedInKey);
        window.location.href='index.html';
    });
}

// ===== Resume Form =====
const resumeForm = document.getElementById('resumeForm');
if(resumeForm){
    const user = JSON.parse(localStorage.getItem(loggedInKey));
    if(!user) window.location.href='index.html';

    resumeForm.addEventListener('submit', function(e){
        e.preventDefault();
        const resume = {
            id: Date.now(),
            userEmail: user.email,
            name: document.getElementById('resName').value.trim(),
            email: document.getElementById('resEmail').value.trim(),
            phone: document.getElementById('resPhone').value.trim(),
            education: document.getElementById('resEducation').value.trim(),
            experience: document.getElementById('resExperience').value.trim(),
            skills: document.getElementById('resSkills').value.trim(),
            languages: document.getElementById('resLanguages').value.trim(),
            summary: document.getElementById('resSummary').value.trim()
        };
        let resumes = JSON.parse(localStorage.getItem(resumesKey)) || [];
        resumes.push(resume);
        localStorage.setItem(resumesKey, JSON.stringify(resumes));
        alert('Resume saved successfully!');
        resumeForm.reset();
    });
}

// ===== Resume Preview =====
const resumeList = document.getElementById('resumeList');
if(resumeList){
    const user = JSON.parse(localStorage.getItem(loggedInKey));
    if(!user) window.location.href='index.html';

    let resumes = JSON.parse(localStorage.getItem(resumesKey)) || [];
    resumes = resumes.filter(r => r.userEmail === user.email);

    if(resumes.length === 0){
        resumeList.innerHTML = '<p class="text-center">No resumes found. Create one!</p>';
    } else {
        resumes.forEach(res => {
            const col = document.createElement('div');
            col.className = 'col-md-6 mb-4';
            col.innerHTML = `
            <div class="card p-3 shadow">
                <h5>${res.name}</h5>
                <p><strong>Email:</strong> ${res.email}</p>
                <p><strong>Phone:</strong> ${res.phone}</p>
                <p><strong>Education:</strong> ${res.education}</p>
                <p><strong>Experience:</strong> ${res.experience}</p>
                <p><strong>Skills:</strong> ${res.skills}</p>
                <p><strong>Languages:</strong> ${res.languages}</p>
                <p><strong>Summary:</strong> ${res.summary}</p>
                <button class="btn btn-warning btn-sm me-2" onclick="editResume(${res.id})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteResume(${res.id})">Delete</button>
            </div>`;
            resumeList.appendChild(col);
        });
    }
}

// ===== Edit & Delete =====
function editResume(id){
    let resumes = JSON.parse(localStorage.getItem(resumesKey)) || [];
    const res = resumes.find(r => r.id === id);
    if(res){
        localStorage.setItem('editResume', JSON.stringify(res));
        window.location.href='resume-form.html';
    }
}

function deleteResume(id){
    if(confirm('Are you sure you want to delete this resume?')){
        let resumes = JSON.parse(localStorage.getItem(resumesKey)) || [];
        resumes = resumes.filter(r => r.id !== id);
        localStorage.setItem(resumesKey, JSON.stringify(resumes));
        location.reload();
    }
}

// ===== Load Edit Resume if exists =====
if(resumeForm){
    const editRes = JSON.parse(localStorage.getItem('editResume'));
    if(editRes){
        document.getElementById('resName').value = editRes.name;
        document.getElementById('resEmail').value = editRes.email;
        document.getElementById('resPhone').value = editRes.phone;
        document.getElementById('resEducation').value = editRes.education;
        document.getElementById('resExperience').value = editRes.experience;
        document.getElementById('resSkills').value = editRes.skills;
        document.getElementById('resLanguages').value = editRes.languages;
        document.getElementById('resSummary').value = editRes.summary;

        resumeForm.addEventListener('submit', function(e){
            e.preventDefault();
            const user = JSON.parse(localStorage.getItem(loggedInKey));
            let resumes = JSON.parse(localStorage.getItem(resumesKey)) || [];
            const index = resumes.findIndex(r => r.id === editRes.id);
            resumes[index] = {
                id: editRes.id,
                userEmail: user.email,
                name: document.getElementById('resName').value.trim(),
                email: document.getElementById('resEmail').value.trim(),
                phone: document.getElementById('resPhone').value.trim(),
                education: document.getElementById('resEducation').value.trim(),
                experience: document.getElementById('resExperience').value.trim(),
                skills: document.getElementById('resSkills').value.trim(),
                languages: document.getElementById('resLanguages').value.trim(),
                summary: document.getElementById('resSummary').value.trim()
            };
            localStorage.setItem(resumesKey, JSON.stringify(resumes));
            localStorage.removeItem('editResume');
            alert('Resume updated successfully!');
            window.location.href='resume-preview.html';
        });
    }
}
