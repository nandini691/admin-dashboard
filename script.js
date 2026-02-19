let students=[];

function showSection(id){
    document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function addStudent(){
    let name=document.getElementById('name').value;
    let className=document.getElementById('class').value;
    let marks=parseInt(document.getElementById('marks').value);
    let attendance=parseInt(document.getElementById('attendanceInput').value);

    if(!name) return;

    students.push({name,className,marks,attendance});
    updateAll();
}

function updateAll(){
    updateDashboard();
    updateTables();
    updateCharts();
}

function updateDashboard(){
    document.getElementById('totalStudents').innerText=students.length;

    if(students.length===0){
        document.getElementById('avgMarks').innerText=0;
        document.getElementById('avgAttendance').innerText="0%";
        return;
    }

    let totalMarks=students.reduce((a,b)=>a+b.marks,0);
    let totalAttendance=students.reduce((a,b)=>a+b.attendance,0);

    document.getElementById('avgMarks').innerText=Math.round(totalMarks/students.length);
    document.getElementById('avgAttendance').innerText=
        Math.round(totalAttendance/students.length)+"%";
}

function updateTables(){

    let html=`<table>
    <tr>
        <th>Name</th>
        <th>Class</th>
        <th>Marks</th>
        <th>Attendance</th>
    </tr>`;

    students.forEach(s=>{
        html+=`<tr>
        <td>${s.name}</td>
        <td>${s.className}</td>
        <td>${s.marks}</td>
        <td>${s.attendance}%</td>
        </tr>`;
    });

    html+=`</table>`;

    document.getElementById('studentTable').innerHTML=html;
    document.getElementById('homeTable').innerHTML=html;

    let attHTML=`<table>
    <tr>
        <th>Name</th>
        <th>Attendance %</th>
    </tr>`;

    students.forEach(s=>{
        attHTML+=`<tr>
        <td>${s.name}</td>
        <td>${s.attendance}%</td>
        </tr>`;
    });

    attHTML+=`</table>`;

    document.getElementById('attendanceTable').innerHTML=attHTML;
}

let marksChart=new Chart(document.getElementById('marksChart'),{
    type:'bar',
    data:{labels:[],datasets:[{label:'Marks',data:[],backgroundColor:'#ff6384'}]},
    options:{responsive:true}
});

let marksChartPage=new Chart(document.getElementById('marksChartPage'),{
    type:'bar',
    data:{labels:[],datasets:[{label:'Marks',data:[],backgroundColor:'#36a2eb'}]},
    options:{responsive:true}
});

function updateCharts(){
    let names=students.map(s=>s.name);
    let marks=students.map(s=>s.marks);

    marksChart.data.labels=names;
    marksChart.data.datasets[0].data=marks;
    marksChart.update();

    marksChartPage.data.labels=names;
    marksChartPage.data.datasets[0].data=marks;
    marksChartPage.update();
}
