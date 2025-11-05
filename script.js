const url = "https://dummyjson.com/users";

const fetchHeader = {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
};

const container = document.getElementById("container");

fetch(url, fetchHeader)
  .then((res) => res.json())
  .then((data) => {
    const users = data.users;

    container.innerHTML = users
      .map(
        (user) => `
      <div class="card">
        <div class="card-header">
          <img src="${user.image}" alt="${user.firstName}">
        </div>
        <div class="card-body">
          <h2>${user.firstName} ${user.lastName}</h2>
          <p><strong>Gender:</strong> ${user.gender}</p>
          <p><strong>Company:</strong> ${user.company.title}</p>
          <div class="divider"></div>
          <p><strong>Country:</strong> ${user.address.country}</p>
          <p><strong>University:</strong> ${user.university}</p>
          <div class="divider"></div>
          <p><strong>Phone:</strong> ${user.phone}</p>
          <p><strong>Email:</strong> ${user.email}</p>
        </div>
      </div>
    `
      )
      .join("");
  })
  .catch(function(error){
    alert("Error fetching user")
    console.log(error);
    
  }

  )
