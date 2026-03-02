// dashboard.js - Handles dashboard interactivity and data

document.addEventListener('DOMContentLoaded', () => {
    // Simulated dashboard data
    const stats = {
        totalTrains: 128,
        ticketsBooked: 342,
        upcomingJourneys: 3
    };
    const recentBookings = [
        { train: 'Express 101', date: '2026-03-05', status: 'Confirmed' },
        { train: 'Intercity 202', date: '2026-03-10', status: 'Pending' },
        { train: 'Superfast 303', date: '2026-03-12', status: 'Cancelled' }
    ];
    // Populate stats
    document.getElementById('totalTrains').textContent = stats.totalTrains;
    document.getElementById('ticketsBooked').textContent = stats.ticketsBooked;
    document.getElementById('upcomingJourneys').textContent = stats.upcomingJourneys;
    // Populate recent bookings
    const tbody = document.getElementById('recentBookings');
    tbody.innerHTML = recentBookings.map(b =>
        `<tr><td>${b.train}</td><td>${b.date}</td><td>${b.status}</td></tr>`
    ).join('');
});

function bookTicket() {
    alert('Redirecting to ticket booking page...');
    // window.location.href = 'book.html';
}
function viewBookings() {
    alert('Redirecting to your bookings...');
    // window.location.href = 'my_bookings.html';
}
