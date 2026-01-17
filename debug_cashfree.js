const pkg = require('cashfree-pg');
console.log('Package exports:', pkg);
if (pkg.Cashfree) {
	console.log('Cashfree Environment:', pkg.Cashfree.Environment);
} else {
	console.log('Cashfree export is missing.');
}
