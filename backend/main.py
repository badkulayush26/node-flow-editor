from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: str = Form(...)):
    data = json.loads(pipeline)
    nodes = data.get('nodes', [])
    edges = data.get('edges', [])
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    
    adj = {node['id']: [] for node in nodes}
    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        if source in adj:
            adj[source].append(target)
            
    visited = {}
    
    def is_cyclic(v):
        visited[v] = 1 # 1 = visiting
        for neighbor in adj.get(v, []):
            if neighbor not in visited:
                if is_cyclic(neighbor):
                    return True
            elif visited[neighbor] == 1:
                return True
        visited[v] = 2 # 2 = visited
        return False
        
    is_dag = True
    for node in nodes:
        if node['id'] not in visited:
            if is_cyclic(node['id']):
                is_dag = False
                break
                
    return {'num_nodes': num_nodes, 'num_edges': num_edges, 'is_dag': is_dag}
