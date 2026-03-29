import { useCallback, useEffect, useRef, useState } from 'react'
import {
  applyDragEndResult,
  normalizeColumnOrders,
  SORT_MODES,
} from '../utils/boardDnD.js'
import { api, getErrorMessage } from '../services/api.js'
import { mapServerTask, toApiDeadline } from '../services/taskMapper.js'
import { TASK_STATUSES } from '../utils/taskConstants.js'

function diffTasksForSync(prev, next) {
  const prevById = new Map(prev.map((t) => [t.id, t]))
  return next.filter((t) => {
    const p = prevById.get(t.id)
    return !p || p.status !== t.status || p.order !== t.order
  })
}

export function useTasks(sortMode = SORT_MODES.MANUAL) {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const sortModeRef = useRef(sortMode)
  sortModeRef.current = sortMode

  const fetchTasks = useCallback(async ({ silent } = {}) => {
    if (!silent) {
      setLoading(true)
      setError(null)
    }
    try {
      const { data } = await api.get('/tasks')
      setTasks(normalizeColumnOrders(data.map(mapServerTask), sortModeRef.current))
      setError(null)
    } catch (e) {
      setError(getErrorMessage(e))
    } finally {
      if (!silent) setLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchTasks()
  }, [fetchTasks])

  useEffect(() => {
    setTasks((prev) => normalizeColumnOrders(prev, sortMode))
  }, [sortMode])

  const persistReorder = useCallback(
    async (prev, next) => {
      const toSync = diffTasksForSync(prev, next)
      if (toSync.length === 0) return
      setSaving(true)
      setError(null)
      try {
        await Promise.all(
          toSync.map((t) =>
            api.put(`/tasks/${t.id}`, { status: t.status, order: t.order }),
          ),
        )
      } catch (e) {
        setError(getErrorMessage(e))
        await fetchTasks({ silent: true })
      } finally {
        setSaving(false)
      }
    },
    [fetchTasks],
  )

  const reorderTasks = useCallback(
    (result) => {
      if (!result?.destination) return
      setTasks((prev) => {
        const next = applyDragEndResult(prev, result, sortMode)
        if (next === prev) return prev
        void persistReorder(prev, next)
        return next
      })
    },
    [persistReorder, sortMode],
  )

  const addTask = useCallback(
    async (payload) => {
      setSaving(true)
      setError(null)
      try {
        const order = tasks.filter((t) => t.status === TASK_STATUSES.PENDING).length
        const { data } = await api.post('/tasks', {
          title: payload.title,
          description: payload.description ?? '',
          deadline: toApiDeadline(payload.deadline),
          status: TASK_STATUSES.PENDING,
          order,
        })
        const mapped = mapServerTask(data)
        setTasks((prev) => normalizeColumnOrders([...prev, mapped], sortMode))
      } catch (e) {
        const msg = getErrorMessage(e)
        setError(msg)
        throw new Error(msg)
      } finally {
        setSaving(false)
      }
    },
    [tasks, sortMode],
  )

  const updateTask = useCallback(
    async (id, patch) => {
      setSaving(true)
      setError(null)
      const body = {}
      if (patch.title !== undefined) body.title = patch.title
      if (patch.description !== undefined) body.description = patch.description
      if (patch.deadline !== undefined) body.deadline = toApiDeadline(patch.deadline)
      if (patch.status !== undefined) body.status = patch.status
      if (patch.priority !== undefined) body.priority = patch.priority
      if (patch.order !== undefined) body.order = patch.order

      const prev = tasks.find((t) => t.id === id)
      if (patch.status !== undefined && prev && patch.status !== prev.status) {
        body.order = 9999
      }

      try {
        const { data } = await api.put(`/tasks/${id}`, body)
        const mapped = mapServerTask(data)
        setTasks((prevList) =>
          normalizeColumnOrders(
            prevList.map((t) => (t.id === id ? mapped : t)),
            sortMode,
          ),
        )
      } catch (e) {
        const msg = getErrorMessage(e)
        setError(msg)
        throw new Error(msg)
      } finally {
        setSaving(false)
      }
    },
    [tasks, sortMode],
  )

  const deleteTask = useCallback(
    async (id) => {
      setSaving(true)
      setError(null)
      try {
        await api.delete(`/tasks/${id}`)
        setTasks((prev) => normalizeColumnOrders(prev.filter((t) => t.id !== id), sortMode))
      } catch (e) {
        const msg = getErrorMessage(e)
        setError(msg)
        throw new Error(msg)
      } finally {
        setSaving(false)
      }
    },
    [sortMode],
  )

  return {
    tasks,
    loading,
    saving,
    error,
    refetch: fetchTasks,
    addTask,
    updateTask,
    deleteTask,
    reorderTasks,
  }
}
