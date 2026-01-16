function Declaration() {
	var seen = [];
  var result = [];

  for (var i = 0; i < arguments.length; i++) {
    var current = Number(arguments[i]);
    var rounded = Math.round(current * 1000) / 1000;

    var exists = false;
    for (var j = 0; j < seen.length; j++) {
      if (seen[j] === rounded) {
        exists = true;
        break;
      }
    }

    if (!exists) {
			seen.push(rounded);
      result.push(current);
    }
  }

  return result.join(" ");
}

console.log(Declaration(1, 1.0004, 1.00049, 0.9999, 2.3333, 2.32999, 2.3455));
