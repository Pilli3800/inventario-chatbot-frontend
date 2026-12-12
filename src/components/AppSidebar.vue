<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { menuItems } from '@/config/menu.config'

const router = useRouter()
const authStore = useAuthStore()
const emit = defineEmits(['navigate'])

/* Control de submenus */
const openKeys = ref([])

const onOpenChange = (keys) => {
  // Solo mantener el ultimo abierto
  openKeys.value = keys.slice(-1)
}

/* Control de Acceso Basado en Roles (RBAC) */
const hasAccess = (item) => {
  if (!item.roles || item.roles.length === 0) {
    return true
  }
  return item.roles.some(role => authStore.roles.includes(role))
}

const filteredMenu = computed(() => {
  return menuItems
    .filter(hasAccess)
    .map(item => {
      if (item.children) {
        const children = item.children.filter(hasAccess)
        return children.length ? { ...item, children } : null
      }
      return item
    })
    .filter(Boolean)
})

/* Navegación */
const onMenuClick = ({ key }) => {
  const findRoute = (items) => {
    for (const item of items) {
      if (item.key === key && item.route) return item.route
      if (item.children) {
        const route = findRoute(item.children)
        if (route) return route
      }
    }
  }

  const route = findRoute(filteredMenu.value)
  if (route) {
    router.push(route)
    emit('navigate')
  }
}
</script>

<template>
  <a-menu class="app-sidebar" theme="dark" mode="inline" :openKeys="openKeys" @openChange="onOpenChange" @click="onMenuClick">
    <template v-for="item in filteredMenu" :key="item.key">

      <template v-if="item.children">
        <a-sub-menu :key="item.key">
          <template #title>
            <a-space>
              <component v-if="item.icon" :is="item.icon" />
              <span :title="item.label" style="font-size: 15px">{{ item.label }}</span>
            </a-space>
          </template>

          <a-menu-item v-for="child in item.children" :key="child.key">
            <span :title="child.label" style="font-size: 15px">{{ child.label }}</span>
          </a-menu-item>
        </a-sub-menu>
      </template>

      <template v-else>
        <a-menu-item :key="item.key">
          <component v-if="item.icon" :is="item.icon" />
          <span :title="item.label" style="font-size: 15px">{{ item.label }}</span>
        </a-menu-item>
      </template>

    </template>
  </a-menu>

</template>

<style scoped>
:deep(.app-sidebar) {
  font-size: 15px;
}

:deep(.app-sidebar .ant-menu-title-content) {
  min-width: 0;
}

:deep(.app-sidebar span[title]) {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
