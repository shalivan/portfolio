// Insert explicitly positioned projects into the date-sorted gallery.
export function galleryOrder(edges) {
  const posts = edges.filter(({ node }) => !node.frontmatter.galleryPosition)
  edges.filter(({ node }) => node.frontmatter.galleryPosition)
    .sort((a, b) => a.node.frontmatter.galleryPosition - b.node.frontmatter.galleryPosition)
    .forEach(edge => posts.splice(edge.node.frontmatter.galleryPosition - 1, 0, edge))
  return posts
}
