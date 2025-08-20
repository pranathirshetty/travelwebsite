// In your booking.js file

// 1. Find the form on the page using its ID
const bookingForm = document.getElementById('booking-form');

// 2. Only run the code if the form actually exists on the page
if (bookingForm) {
  // 3. Listen for the form to be submitted
  bookingForm.addEventListener('submit', async (event) => {
    // Stop the page from reloading, which is the default form behavior
    event.preventDefault();

    // 4. Create an object with the data from all the input fields
    const bookingData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      date: document.getElementById('date').value,
      travelers: parseInt(document.getElementById('travelers').value)
    };

    // 5. Send the data to the server using the fetch API
    try {
      const response = await fetch('http://localhost:3000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();

      // 6. Show a success or failure message based on the server's response
      if (response.ok) {
        alert(`Booking successful! Your booking ID is: ${result.bookingId}`);
        bookingForm.reset(); // Clear the form fields
      } else {
        alert(`Booking failed: ${result.message}`);
      }
    } catch (error) {
      // This catch block will run if the server is down or can't be reached
      console.error('Error:', error);
      alert('An error occurred. Please try again.');
    }
  });
}