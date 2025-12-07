const stripe = require('stripe')(process.env.STRIPE_SECRET);

exports.handler = async function(event, context) {
  try {
    const body = JSON.parse(event.body);
    const priceId = body.priceId;
    const domain = process.env.DOMAIN || 'https://your-site.example.com';

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{price: priceId, quantity: 1}],
      success_url: domain + '/success?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: domain + '/cancel'
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ url: session.url })
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
