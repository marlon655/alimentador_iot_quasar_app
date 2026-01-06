const requireAuth = (to, from, next) => {
  const token = localStorage.getItem('token')
  if (!token) return next('/login')

  const payload = JSON.parse(atob(token.split('.')[1]))
  const expirou = payload.exp * 1000 < Date.now()
  if (expirou) {
    localStorage.removeItem('token')
    return next('/login')
  }

  next()
}

const routes = [
  {
    path: '/password-define',
    component: () => import('layouts/RecoveryLayout.vue'),
    children: [
      {
        path: '',
        name: 'password-define',
        component: () => import('pages/DefinePasswordPage.vue')
      }
    ]
  },
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', redirect: '/dashboard' },
      { path: 'dashboard', component: () => import('pages/DashboardPage.vue'), beforeEnter: requireAuth },
      { path: 'select-device', component: () => import('pages/SelectDevice.vue'), beforeEnter: requireAuth },

      // Agenda (CRUD)
      { path: 'agenda', component: () => import('pages/agenda/agendaList.vue'), beforeEnter: requireAuth },
      { path: 'agenda/novo/:dia', name: 'adicionar-agenda', component: () => import('pages/agenda/agendaForm.vue'), props: true, beforeEnter: requireAuth },
      { path: 'agenda/editar/:dia/:idx', name: 'editar-agenda', component: () => import('pages/agenda/agendaForm.vue'), props: true, beforeEnter: requireAuth },
      { path: 'relogio', component: () => import('pages/relogio/RelogioPage.vue'), beforeEnter: requireAuth },
    ]
  },
  {
    path: '/login',
    component: () => import('layouts/LoginLayout.vue'),
    beforeEnter: (to, from, next) => {
      const token = localStorage.getItem('token')
      if (token) {
        const payload = JSON.parse(atob(token.split('.')[1]))
        const expirou = payload.exp * 1000 < Date.now()
        if (!expirou) {
          return next('/dashboard')
        }
      }
      next()
    },
    children: [
      { path: '', component: () => import('pages/LoginPage.vue') }
    ],
  }

]

export default routes
