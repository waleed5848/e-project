// Set current year in footer
      document.getElementById('currentYear').textContent = new Date().getFullYear();

      // Modal dynamic content
      const designerModal = document.getElementById('designerModal');
      if (designerModal) {
        designerModal.addEventListener('show.bs.modal', event => {
          const button = event.relatedTarget;
          const name = button.getAttribute('data-name');
          const role = button.getAttribute('data-role');
          const image = button.getAttribute('data-image');
          const experience = button.getAttribute('data-experience');
          const reviews = button.getAttribute('data-reviews');
          const other = button.getAttribute('data-other');

          const modalTitle = designerModal.querySelector('.modal-title');
          const modalBody = designerModal.querySelector('.modal-body');

          modalTitle.textContent = `${name} - ${role}`;
          modalBody.innerHTML = `
            <img src="${image}" alt="${name}" class="img-fluid mb-3 rounded">
            <p><strong>Work Experience:</strong> ${experience}</p>
            <p><strong>Reviews:</strong> ${reviews}</p>
            <p><strong>Other Details:</strong> ${other}</p>
          `;
        });
      }