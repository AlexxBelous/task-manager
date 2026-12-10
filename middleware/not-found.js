const notFound = ( req, res ) => res.status( 404 ).send( 'Sorry, but router does not exist' );

module.exports = notFound;