const isProjectRegionWales = (regions) => {
	return Array.isArray(regions) && regions.includes('wales');
};

module.exports = { isProjectRegionWales };
