exports.normalize = (value, mode) => {
    let v = String(value);

    if (mode.ignoreCase) v = v.toLowerCase();
    if (mode.ignoreSpace) v = v.replace(/\s+/g, '');

    return v;
};
