export default class Router {
    constructor(routes) {
        this.routes = routes;
        this.app = document.getElementById('app');

        window.addEventListener('popstate', () => {
            this.loadRoute(location.pathname);
        });

        document.body.addEventListener('click', e => {
            if (e.target.matches('[data-link]')) {
                e.preventDefault();
                this.navigateTo(e.target.href);
            }
        });

        this.loadRoute(location.pathname);
    }

    navigateTo(url) {
        // Extract pathname from full URL if needed
        const pathname = url.startsWith('http') ? new URL(url).pathname : url;
        history.pushState(null, null, pathname);
        this.loadRoute(pathname);
    }

    async loadRoute(url) {
        const match = this.routes.find(route => {
            return url === route.path; // Simple exact match for now
        });

        const route = match || this.routes[0]; // Default to first route (Home)

        // Update active link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === route.path) {
                link.classList.add('active');
            }
        });

        this.app.innerHTML = await route.view();

        if (route.afterRender) {
            route.afterRender();
        }
    }
}
