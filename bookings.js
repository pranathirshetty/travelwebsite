
const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
  bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const bookingData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      date: document.getElementById('date').value,
      travelers: parseInt(document.getElementById('travelers').value)
    };

    try {
      const response = await fetch('http://localhost:3000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();
 
      if (response.ok) {
        alert(`Booking successful! Your booking ID is: ${result.bookingId}`);
        bookingForm.reset(); 
      } else {
        alert(`Booking failed: ${result.message}`);
      }
    } catch (error) {
     
      console.error('Error:', error);
      alert('An error occurred. Please try again.');
    }
  });
}