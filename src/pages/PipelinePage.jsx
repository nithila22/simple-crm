import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import API from '../api';

// Reusable column component for the Kanban board
const KanbanColumn = ({ column, columnIndex }) => (
  <div className="flex flex-col bg-gradient-to-b from-slate-200 to-slate-100 dark:from-slate-700 dark:to-slate-600 rounded-lg shadow-md p-3 mx-2 w-64">
    <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">{column.name ?? `Column ${column.id}`}</h2>
    <Droppable droppableId={String(column.id)}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          className={`flex-1 min-h-[100px] ${snapshot.isDraggingOver ? 'bg-slate-300 dark:bg-slate-800' : ''}`}
        >
          {column.deals && column.deals.map((deal, dealIndex) => (
            <Draggable key={deal.id} draggableId={String(deal.id)} index={dealIndex}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  {...provided.dragHandleProps}
                  className={`p-2 mb-2 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 shadow-sm ${snapshot.isDragging ? 'bg-slate-100 dark:bg-slate-700' : ''}`}
                >
                  <Link
                    to={`/pipeline/${column.id}`}
                    className="block text-slate-900 dark:text-white font-medium hover:underline"
                  >
                    {deal.name ?? `Deal ${deal.id}`}
                  </Link>
                  <div className="flex justify-between items-center mt-1 text-sm text-slate-600 dark:text-slate-300">
                    <span>Value: ${deal.value ?? 'N/A'}</span>
                    <span className={`px-2 py-1 rounded ${deal.status === 'won' ? 'bg-green-200 text-green-800' : deal.status === 'lost' ? 'bg-red-200 text-red-800' : 'bg-blue-200 text-blue-800'}`}> {deal.status ?? 'unknown'} </span>
                  </div>
                </div>
              )}
            </Draggable>
          ))}
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  </div>
);

const PipelinePage = ({ dark, setDark, onLogout }) => {
  const navigate = useNavigate();
  const [pipelines, setPipelines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPipelines = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await API.get('/pipelines');
      const data = res.data?.items ?? res.data;
      if (Array.isArray(data)) {
        // Ensure each pipeline has a deals array for the Kanban board
        const normalized = data.map(p => ({
          ...p,
          deals: p.deals ?? []
        }));
        setPipelines(normalized);
      } else {
        setPipelines([]);
        setError('Unexpected response format');
      }
    } catch (err) {
      setError('Failed to load pipelines');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPipelines();
  }, []);

  const handleLogout = () => {
    if (onLogout) onLogout();
    localStorage.removeItem('access_token');
    navigate('/login');
  };

  const onDragEnd = result => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const sourceColId = source.droppableId;
    const destColId = destination.droppableId;

    const newPipelines = [...pipelines];
    const sourceCol = newPipelines.find(col => String(col.id) === sourceColId);
    const destCol = newPipelines.find(col => String(col.id) === destColId);
    if (!sourceCol || !destCol) return;

    const movedDeal = sourceCol.deals.splice(source.index, 1)[0];
    destCol.deals.splice(destination.index, 0, movedDeal);

    setPipelines(newPipelines);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col p-4">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Pipelines</h1>
        <div className="flex items-center gap-4">
          <button
            onClick={fetchPipelines}
            className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          {onLogout && (
            <button
              onClick={handleLogout}
              className="text-sm text-red-600 hover:text-red-800"
            >
              Logout
            </button>
          )}
        </div>
      </header>
      {loading && (
        <p className="text-slate-600 dark:text-slate-300 mb-2">Loading...</p>
      )}
      {error && (
        <p className="text-red-600 mb-2">{error}</p>
      )}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex overflow-x-auto pb-4">
          {pipelines.map((pipeline, idx) => (
            <KanbanColumn key={pipeline.id} column={pipeline} columnIndex={idx} />
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};

export default PipelinePage;
