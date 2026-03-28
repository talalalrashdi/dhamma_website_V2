export const workQuery = `*[_type == "work"] | order(_createdAt desc)`;
export const postQuery = `*[_type == "post"] | order(publishedAt desc)`;
export const serviceQuery = `*[_type == "service"] | order(order asc)`;
export const testimonialQuery = `*[_type == "testimonial"] | order(order asc)`;
