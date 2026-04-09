 const form = document.getElementById('reviewForm');
  const submittedReviews = document.getElementById('submittedReviews');

  form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const comment = document.getElementById('comment').value;
    const rating = document.getElementById('rating').value;

     const newReview = document.createElement('p');
    newReview.innerHTML = `<span class="stars">${rating}</span> — <strong>${name}</strong>: "${comment}"`;

    submittedReviews.appendChild(newReview);
    form.reset();
  });
