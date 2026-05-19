const API_URL = "http://localhost:3001/rides";

const ridesContainer = document.getElementById("rides");

async function fetchRides() {
  const response = await fetch(API_URL);

  const rides = await response.json();

  ridesContainer.innerHTML = "";

  rides.forEach((ride) => {
    const div = document.createElement("div");

    div.className =
      "bg-white rounded-xl shadow p-6 flex items-center justify-between";

    div.innerHTML = `
      <div>

        <div class="text-xl font-semibold">
          ${ride.pickup} → ${ride.destination}
        </div>

        <div class="text-gray-500 mt-1">
          Price: ${ride.price}
        </div>

      </div>

      <div class="flex gap-2">

        <button
          onclick="editRide(${ride.id})"
          class="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Edit
        </button>

        <button
          onclick="deleteRide(${ride.id})"
          class="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Delete
        </button>

      </div>
    `;

    ridesContainer.appendChild(div);
  });
}

async function createRide() {
  const pickup = document.getElementById("pickup").value;

  const destination = document.getElementById("destination").value;

  const price = Number(document.getElementById("price").value);

  await fetch(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      pickup,
      destination,
      price,
      status: "created",
      passengerId: 1,
      driverId: 1,
    }),
  });

  fetchRides();
}

async function deleteRide(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  fetchRides();
}

async function editRide(id) {
  const newPickup = prompt("New pickup");

  if (!newPickup) return;

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      pickup: newPickup,
    }),
  });

  fetchRides();
}

fetchRides();
