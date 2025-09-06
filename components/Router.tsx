'use client'
import React, { useState, useEffect } from 'react'

interface RouteProps {
  path: string
  component: React.ComponentType<any>
  props?: any
}

interface RouterProps {
  routes: RouteProps[]
  defaultComponent: React.ComponentType<any>
}

export const Router: React.FC<RouterProps> = ({ routes, defaultComponent: DefaultComponent }) => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (path: string) => {
    window.history.pushState({}, '', path)
    setCurrentPath(path)
  }

  // Find matching route
  const currentRoute = routes.find(route => {
    if (route.path.includes(':')) {
      // Handle dynamic routes like /doctors/:doctorId
      const routePattern = route.path.replace(/:[^\s/]+/g, '([\\w-]+)')
      const regex = new RegExp(`^${routePattern}$`)
      return regex.test(currentPath)
    }
    return route.path === currentPath
  })

  // Extract params for dynamic routes
  const getRouteParams = () => {
    if (!currentRoute || !currentRoute.path.includes(':')) return {}
    
    const routeSegments = currentRoute.path.split('/')
    const pathSegments = currentPath.split('/')
    const params: { [key: string]: string } = {}
    
    routeSegments.forEach((segment, index) => {
      if (segment.startsWith(':')) {
        const paramName = segment.slice(1)
        params[paramName] = pathSegments[index]
      }
    })
    
    return params
  }

  if (currentRoute) {
    const Component = currentRoute.component
    const params = getRouteParams()
    return <Component {...currentRoute.props} params={params} navigate={navigate} />
  }

  return <DefaultComponent navigate={navigate} />
}

export const useRouter = () => {
  const navigate = (path: string) => {
    window.history.pushState({}, '', path)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return { navigate, currentPath: window.location.pathname }
}