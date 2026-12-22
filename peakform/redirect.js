const destination = new URL(document.querySelector('link[rel="canonical"]').href);
destination.search = window.location.search;
destination.hash = window.location.hash;
window.location.replace(destination.href);
