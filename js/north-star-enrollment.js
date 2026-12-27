(function () {
    // Change the state manually after verifying the Stripe link and available places.
    // Use "preview", "founding", "standard", "sold-out", or "closed".
    const enrollment = {
        state: 'preview',
        links: {
            founding: '',
            standard: ''
        }
    };

    const status = document.getElementById('enrollment-status');
    const checkout = document.getElementById('cohort-checkout');
    const tiers = {
        founding: 'Founding price',
        standard: 'Cohort price'
    };

    if (enrollment.state === 'preview') return;

    status.hidden = false;

    if (enrollment.state === 'sold-out' || enrollment.state === 'closed') {
        status.textContent = enrollment.state === 'sold-out'
            ? 'The founding cohort is full.'
            : 'Enrollment for the founding cohort has closed.';
        return;
    }

    const tier = tiers[enrollment.state];
    const link = enrollment.links[enrollment.state];

    // Accept only hosted Stripe Payment Links. The sandbox uses test_ links.
    if (!tier || !/^https:\/\/buy\.stripe\.com\/[a-zA-Z0-9_]+$/.test(link)) {
        status.textContent = 'Online enrollment is currently unavailable.';
        return;
    }

    document.querySelector('[data-tier="' + enrollment.state + '"]').setAttribute('aria-current', 'true');
    status.textContent = tier + ' is available.';
    checkout.href = link;
    checkout.removeAttribute('aria-disabled');
})();
