const routes = [
{
  path: '/',
  component: () => import('layouts/MainLayout.vue'),
  children: [
      { path: '', redirect: '/dashboard' },
      { path: 'dashboard', component: () => import('pages/DashboardPage.vue') },

      // Agenda (CRUD)
      { path: 'agenda', component: () => import('pages/agenda/agendaList.vue') },
      { path: 'agenda/novo', component: () => import('pages/agenda/agendaForm.vue') },
      { path: 'agenda/:id/editar', component: () => import('pages/agenda/agendaForm.vue') },
      {path: '/relogio', component: () => import('pages/relogio/RelogioPage.vue')},
  ]
},


  // // Always leave this as last one,
  // // but you can also remove it
  // {
  //   path: '/:catchAll(.*)*',
  //   component: () => import('pages/ErrorNotFound.vue')
  // },

  {
  path: '/login',
    component: () => import('layouts/LoginLayout.vue'),
    children: [
      { path: '', component: () => import('pages/LoginPage.vue') }
    ],
}

]

export default routes
