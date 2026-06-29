async function searchMember() {

    let id = document.getElementById("search").value.trim().toUpperCase();

    let response = await fetch("members.json");
    let members = await response.json();

    let member = members.find(m => m.scout_id === id);

    let result = document.getElementById("result");

    if(member){

        result.innerHTML = `
        <div style="padding:20px;background:white;border-radius:15px;box-shadow:0 5px 15px rgba(0,0,0,.15);margin-top:20px;">

            <div style="text-align:center;">
                <img src="Images/logo.png" width="90">
                <h2 style="color:#0b5ed7;">JAFARIYA SCOUTS</h2>
                <h3 style="color:green;">✅ VERIFIED MEMBER</h3>

                <img src="${member.photo}" style="width:130px;height:130px;border-radius:50%;border:4px solid #0b5ed7;object-fit:cover;margin-top:10px;">
                

            <hr>

            <p><b>Name:</b> ${member.name}</p>

            <p><b>Scout ID:</b> ${member.scout_id}</p>

            <p><b>Designation:</b> ${member.designation}</p>

            <p><b>Unit:</b> ${member.unit}</p>

            <p><b>Blood Group:</b> ${member.blood_group}</p>

            <p><b>Status:</b>
            <span style="color:green;font-weight:bold;">${member.status}</span></p>

        </div>
        `;

    }else{

        result.innerHTML=`
        <div style="padding:20px;background:#fff5f5;border:2px solid red;border-radius:10px;margin-top:20px;">
        <h2 style="color:red;">❌ Member Not Found</h2>
        </div>
        `;

    }

}