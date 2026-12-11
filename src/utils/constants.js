

export const categories = ['Water Pollution', 'Land Degradation', 'Deforestation', 'Suspected Illegal Mining', 'Other Environmental Concerns']

export const statuses = ['Submitted', 'Under Review', 'Verified', 'Resolved']

export const regionList = ['Western', 'Western North', 'Ashanti', 'Central', 'Eastern']

export const shortCategory = (category) => category === 'Other Environmental Concerns' ? 'Other concerns' : category === 'Suspected Illegal Mining' ? 'Suspected activity' : category
