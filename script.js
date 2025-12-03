// // === SIGN IN POPUP SHOWS AFTER 5 SECONDS ===
// window.addEventListener('load', function () {
//     setTimeout(function () {
//         const popup = document.getElementById('signupPopup');
//         if (popup) {
//             popup.classList.add('active');
//             document.body.style.overflow = 'hidden'; 
//         }
//     }, 5000);
// });


// // === WHEN SIGN-IN POPUP IS ACTIVE, ANY CLICK REDIRECTS TO signin.html ===
// document.addEventListener('click', function (e) {
//     const popup = document.getElementById('signupPopup');

//     // Redirect ONLY if popup is visible
//     if (
//         popup &&
//         popup.classList.contains('active') &&
//         popup.style.display !== "none"
//     ) {
//         // Remove popup state so cards work after redirect
//         popup.classList.remove('active');
//         popup.style.display = "none";

//         window.location.href = "signin.html";

//         e.preventDefault();
//         e.stopPropagation();
//         return false;
//     }
// });



// // === CARD MODALS OPEN ONLY IF SIGN-IN POPUP IS NOT ACTIVE ===
// function openModal(modalId) {
//     const popup = document.getElementById('signupPopup');

//     if (popup && popup.classList.contains('active')) {
//         window.location.href = "signin.html";
//         return;
//     }

//     const modal = document.getElementById(modalId);
//     if (modal) {
//         modal.classList.add('active');
//         document.body.style.overflow = 'hidden';
//     }
// }


// // === CLOSE CARD MODAL ===
// function closeModal(modalId) {
//     const modal = document.getElementById(modalId);
//     if (modal) {
//         modal.classList.remove('active');
//         document.body.style.overflow = 'auto';
//     }
// }


// // === CLICKING OUTSIDE CARD MODAL CLOSES IT ===
// window.addEventListener('click', function (event) {
//     if (event.target.classList.contains('modal')) {
//         event.target.classList.remove('active');
//         document.body.style.overflow = 'auto';
//     }
// });


// // === PREVENT MODAL INTERNAL CLICK FROM CLOSING ===
// document.addEventListener('click', function (e) {
//     const modalContent = e.target.closest('.modal-content');
//     if (modalContent) {
//         e.stopPropagation();
//     }
// }, true);
