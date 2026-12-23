var addContactBtn = document.getElementById("addContactBtn");
var fullNameInput = document.getElementById("fullName");
var phoneInput = document.getElementById("phoneNumber");
var emailInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var isFavoriteInput = document.getElementById("isFavorite");
var isEmergencyInput = document.getElementById("isEmergency");
var photoInput = document.getElementById("photoInput");
var photoPreview = document.querySelector(".contact-photo-preview");
var saveBtn = document.getElementById("saveContactBtn");
var updateBtn = document.getElementById("updateContactBtn");
var modalTitle = document.getElementById("addContactModalLabel");
var modalElement = document.getElementById("addContactModal");
var searchInput = document.getElementById("searchInput");
var rowData = document.getElementById("rowData");
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");
var totalContactsEl = document.getElementById("totalContacts");
var favoritesCountEl = document.getElementById("favoritesCount");
var emergencyCountEl = document.getElementById("emergencyCount");
var contactsCountEl = document.getElementById("contactsCount");

var contactModal = new bootstrap.Modal(modalElement);
var contacts = JSON.parse(localStorage.getItem("contacts")) || [];
var currentIndex = -1;
var currentPhoto = "";
var avatarColors = [
  "bg-primary",
  "bg-danger",
  "bg-success",
  "bg-warning",
  "bg-info",
  "bg-secondary",
];

function saveToStorage() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function getInitials(name) {
  var parts = name.trim().split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function getAvatarColor(index) {
  return avatarColors[index % avatarColors.length];
}

function capitalize(text) {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function clearForm() {
  fullNameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  isFavoriteInput.checked = false;
  isEmergencyInput.checked = false;
  photoInput.value = "";
  currentPhoto = "";
  currentIndex = -1;
  photoPreview.innerHTML = `<i class="fas fa-user"></i>`;
  modalTitle.textContent = "Add New Contact";
  saveBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
}

function validateContact() {
  var name = fullNameInput.value.trim();
  var phone = phoneInput.value.trim();
  var email = emailInput.value.trim();

  var nameRegex = /^[a-zA-Z\u0600-\u06FF\s]{2,50}$/;
  var phoneRegex = /^(01[0125]\d{8}|\+?\d{10,15})$/;
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!nameRegex.test(name)) {
    Swal.fire("Invalid Name", "Please enter a valid full name (at least 2 letters).", "error");
    return false;
  }

  if (!phoneRegex.test(phone)) {
    Swal.fire("Invalid Phone", "Please enter a valid phone number (e.g. 01012345678).", "error");
    return false;
  }

  if (email !== "" && !emailRegex.test(email)) {
    Swal.fire("Invalid Email", "Please enter a valid email address.", "error");
    return false;
  }

  return true;
}

function getFormData() {
  return {
    name: fullNameInput.value.trim(),
    phone: phoneInput.value.trim(),
    email: emailInput.value.trim(),
    address: addressInput.value.trim(),
    group: groupInput.value,
    notes: notesInput.value.trim(),
    isFavorite: isFavoriteInput.checked,
    isEmergency: isEmergencyInput.checked,
    photo: currentPhoto,
  };
}

function addContact() {
  if (!validateContact()) return;

  contacts.push(getFormData());
  saveToStorage();
  displayContacts(searchInput.value);
  clearForm();
  contactModal.hide();
  Swal.fire("Added!", "Contact has been added successfully.", "success");
}

function editContact(index) {
  var contact = contacts[index];
  currentIndex = index;

  fullNameInput.value = contact.name;
  phoneInput.value = contact.phone;
  emailInput.value = contact.email;
  addressInput.value = contact.address;
  groupInput.value = contact.group;
  notesInput.value = contact.notes;
  isFavoriteInput.checked = contact.isFavorite;
  isEmergencyInput.checked = contact.isEmergency;
  currentPhoto = contact.photo || "";

  if (currentPhoto) {
    photoPreview.innerHTML = `<img src="${currentPhoto}" alt="${contact.name}">`;
  } else {
    photoPreview.innerHTML = `<i class="fas fa-user"></i>`;
  }

  modalTitle.textContent = "Update Contact";
  saveBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  contactModal.show();
}

function updateContact() {
  if (!validateContact() || currentIndex === -1) return;

  contacts[currentIndex] = getFormData();
  saveToStorage();
  displayContacts(searchInput.value);
  clearForm();
  contactModal.hide();
  Swal.fire("Updated!", "Contact has been updated successfully.", "success");
}

function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete this contact?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it",
  }).then(function (result) {
    if (result.isConfirmed) {
      contacts.splice(index, 1);
      saveToStorage();
      displayContacts(searchInput.value);
      Swal.fire("Deleted!", "Contact has been deleted.", "success");
    }
  });
}

function toggleFavorite(index) {
  contacts[index].isFavorite = !contacts[index].isFavorite;
  saveToStorage();
  displayContacts(searchInput.value);
}

function toggleEmergency(index) {
  contacts[index].isEmergency = !contacts[index].isEmergency;
  saveToStorage();
  displayContacts(searchInput.value);
}

function displayContacts(searchTerm) {
  var term = (searchTerm || "").trim().toLowerCase();
  var html = "";

  for (var i = 0; i < contacts.length; i++) {
    var c = contacts[i];
    var matchName = c.name.toLowerCase().includes(term);
    var matchPhone = c.phone.toLowerCase().includes(term);
    var matchEmail = c.email.toLowerCase().includes(term);

    if (term !== "" && !matchName && !matchPhone && !matchEmail) {
      continue;
    }

    var avatarClasses = "contact-avatar " + getAvatarColor(i);
    if (c.isFavorite) avatarClasses += " favorite";
    if (c.isEmergency) avatarClasses += " emergency";

    var avatarContent = c.photo
      ? `<img src="${c.photo}" alt="${c.name}" class="rounded-3">`
      : getInitials(c.name);

    var emailRow = c.email
      ? `<div class="contact-detail email">
           <i class="fas fa-envelope"></i>
           <span>${c.email}</span>
         </div>`
      : "";

    var addressRow = c.address
      ? `<div class="contact-detail address">
           <i class="fas fa-map-marker-alt"></i>
           <span>${c.address}</span>
         </div>`
      : "";

    var groupTag = c.group
      ? `<span class="tag ${c.group}">${capitalize(c.group)}</span>`
      : "";

    var emergencyTag = c.isEmergency
      ? `<span class="tag emergency"><i class="fas fa-heartbeat"></i> Emergency</span>`
      : "";

    var emailBtn = c.email
      ? `<a href="mailto:${c.email}" class="contact-action email text-decoration-none" title="Email">
           <i class="fas fa-envelope"></i>
         </a>`
      : `<button class="contact-action email" title="No Email" disabled>
           <i class="fas fa-envelope"></i>
         </button>`;

    html += `
      <div class="col-md-6">
        <div class="contact-card">
          <div class="contact-header">
            <div class="${avatarClasses}">
              ${avatarContent}
            </div>
            <div class="contact-info">
              <h4>${c.name}</h4>
            </div>
          </div>
          <div class="contact-details">
            <div class="contact-detail phone">
              <i class="fas fa-phone"></i>
              <span>${c.phone}</span>
            </div>
            ${emailRow}
            ${addressRow}
          </div>
          <div class="contact-tags">
            ${groupTag}
            ${emergencyTag}
          </div>
          <div class="contact-actions">
            <a href="tel:${c.phone}" class="contact-action call text-decoration-none" title="Call">
              <i class="fas fa-phone"></i>
            </a>
            ${emailBtn}
            <button class="contact-action favorite ${c.isFavorite ? "active" : ""}" onclick="toggleFavorite(${i})" title="Favorite">
              <i class="${c.isFavorite ? "fas" : "far"} fa-star"></i>
            </button>
            <button class="contact-action emergency ${c.isEmergency ? "active" : ""}" onclick="toggleEmergency(${i})" title="Emergency">
              <i class="${c.isEmergency ? "fas" : "far"} fa-heart"></i>
            </button>
            <button class="contact-action" onclick="editContact(${i})" title="Edit">
              <i class="fas fa-edit"></i>
            </button>
            <button class="contact-action delete" onclick="deleteContact(${i})" title="Delete">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (html === "") {
    rowData.innerHTML = `<p class="alert alert-danger text-center">No contacts found</p>`;
  } else {
    rowData.innerHTML = html;
  }

  displaySidebarLists();
  updateStats();
}

function displaySidebarLists() {
  var favHtml = "";
  var emgHtml = "";

  for (var i = 0; i < contacts.length; i++) {
    var c = contacts[i];
    var avatar = c.photo
      ? `<img src="${c.photo}" alt="${c.name}">`
      : getInitials(c.name);

    if (c.isFavorite) {
      favHtml += `
        <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar ${getAvatarColor(i)}">
            ${avatar}
          </div>
          <div class="sidebar-contact-info">
            <h5>${c.name}</h5>
            <p>${c.phone}</p>
          </div>
          <a href="tel:${c.phone}" class="sidebar-call-btn favorites-call text-decoration-none" title="Call">
            <i class="fas fa-phone"></i>
          </a>
        </div>
      `;
    }

    if (c.isEmergency) {
      emgHtml += `
        <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar ${getAvatarColor(i)}">
            ${avatar}
          </div>
          <div class="sidebar-contact-info">
            <h5>${c.name}</h5>
            <p>${c.phone}</p>
          </div>
          <a href="tel:${c.phone}" class="sidebar-call-btn emergency-call text-decoration-none" title="Call">
            <i class="fas fa-phone"></i>
          </a>
        </div>
      `;
    }
  }

  favoritesList.innerHTML = favHtml || `<p class="empty-state">No favorite contacts yet</p>`;
  emergencyList.innerHTML = emgHtml || `<p class="empty-state">No emergency contacts yet</p>`;
}

function updateStats() {
  var favCount = 0;
  var emgCount = 0;

  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].isFavorite) favCount++;
    if (contacts[i].isEmergency) emgCount++;
  }

  totalContactsEl.textContent = contacts.length;
  contactsCountEl.textContent = contacts.length;
  favoritesCountEl.textContent = favCount;
  emergencyCountEl.textContent = emgCount;
}

photoInput.addEventListener("change", function () {
  var file = photoInput.files[0];
  if (!file) return;

  var reader = new FileReader();
  reader.onload = function (e) {
    currentPhoto = e.target.result;
    photoPreview.innerHTML = `<img src="${currentPhoto}" alt="Preview">`;
  };
  reader.readAsDataURL(file);
});

addContactBtn.addEventListener("click", clearForm);
saveBtn.addEventListener("click", addContact);
updateBtn.addEventListener("click", updateContact);
searchInput.addEventListener("input", function () {
  displayContacts(searchInput.value);
});
modalElement.addEventListener("hidden.bs.modal", clearForm);

displayContacts("");
