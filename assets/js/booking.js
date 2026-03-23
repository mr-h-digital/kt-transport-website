function submitBooking() {
  const name = document.getElementById('fullname').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const pickup = document.getElementById('pickup').value.trim();
  const dropoff = document.getElementById('dropoff').value.trim();
  const date = document.getElementById('tripdate').value;
  const time = document.getElementById('triptime').value;
  const passengers = document.getElementById('passengers').value;
  const selectedService = document.querySelector('input[name="service"]:checked');
  const service = selectedService ? selectedService.value : '';

  if (!name || !phone || !pickup || !dropoff || !date || !time || !passengers || !service) {
    alert('Please fill in all fields before submitting.');
    return;
  }

  const dateObj = new Date(date);
  const formattedDate = dateObj.toLocaleDateString('en-ZA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const [h, m] = time.split(':');
  const hr = parseInt(h, 10);
  const formattedTime = `${hr % 12 || 12}:${m} ${hr >= 12 ? 'PM' : 'AM'}`;

  const msg =
    `🚗 *New K&T Transport Booking*%0A%0A` +
    `*Service:* ${service}%0A` +
    `*Name:* ${name}%0A` +
    `*Phone:* ${phone}%0A` +
    `*Pickup:* ${pickup}%0A` +
    `*Drop-off:* ${dropoff}%0A` +
    `*Date:* ${formattedDate}%0A` +
    `*Time:* ${formattedTime}%0A` +
    `*Passengers:* ${passengers}`;

  document.getElementById('bookingForm').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';

  setTimeout(() => {
    window.open(`https://wa.me/27787784182?text=${msg}`, '_blank');
  }, 600);
}

function resetForm() {
  document.getElementById('bookingForm').reset();
  document.getElementById('bookingForm').style.display = 'grid';
  document.getElementById('formSuccess').style.display = 'none';
}
