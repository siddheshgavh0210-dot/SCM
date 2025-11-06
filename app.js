// Data structures
let nodes = [
    {id: "S1", name: "Raw Materials Supplier A", type: "Supplier", location: "Mumbai", capacity: 5000, currentLoad: 3200},
    {id: "S2", name: "Raw Materials Supplier B", type: "Supplier", location: "Delhi", capacity: 4000, currentLoad: 2800},
    {id: "S3", name: "Component Supplier C", type: "Supplier", location: "Bangalore", capacity: 3500, currentLoad: 1500},
    {id: "M1", name: "Factory Alpha", type: "Manufacturer", location: "Pune", capacity: 8000, currentLoad: 6000},
    {id: "M2", name: "Factory Beta", type: "Manufacturer", location: "Chennai", capacity: 7000, currentLoad: 4500},
    {id: "D1", name: "Distribution Hub North", type: "Distributor", location: "Chandigarh", capacity: 5000, currentLoad: 3500},
    {id: "D2", name: "Distribution Hub South", type: "Distributor", location: "Hyderabad", capacity: 4500, currentLoad: 2800},
    {id: "R1", name: "Retail Store Mumbai", type: "Retailer", location: "Mumbai", capacity: 1000, currentLoad: 750},
    {id: "R2", name: "Retail Store Delhi", type: "Retailer", location: "Delhi", capacity: 1200, currentLoad: 800},
    {id: "R3", name: "Retail Store Bangalore", type: "Retailer", location: "Bangalore", capacity: 1100, currentLoad: 900},
    {id: "R4", name: "Retail Store Hyderabad", type: "Retailer", location: "Hyderabad", capacity: 1050, currentLoad: 700}
];

let edges = [
    {from: "S1", to: "M1", cost: 150, deliveryTime: 5, quantity: 2000},
    {from: "S1", to: "M2", cost: 250, deliveryTime: 10, quantity: 1200},
    {from: "S2", to: "M1", cost: 200, deliveryTime: 7, quantity: 1500},
    {from: "S2", to: "M2", cost: 180, deliveryTime: 6, quantity: 1300},
    {from: "S3", to: "M1", cost: 120, deliveryTime: 4, quantity: 1000},
    {from: "S3", to: "M2", cost: 140, deliveryTime: 5, quantity: 500},
    {from: "M1", to: "D1", cost: 300, deliveryTime: 8, quantity: 3000},
    {from: "M1", to: "D2", cost: 400, deliveryTime: 12, quantity: 3000},
    {from: "M2", to: "D1", cost: 350, deliveryTime: 10, quantity: 2500},
    {from: "M2", to: "D2", cost: 280, deliveryTime: 8, quantity: 2000},
    {from: "D1", to: "R1", cost: 100, deliveryTime: 2, quantity: 800},
    {from: "D1", to: "R2", cost: 90, deliveryTime: 2, quantity: 900},
    {from: "D1", to: "R3", cost: 150, deliveryTime: 3, quantity: 600},
    {from: "D2", to: "R2", cost: 200, deliveryTime: 4, quantity: 500},
    {from: "D2", to: "R3", cost: 120, deliveryTime: 3, quantity: 800},
    {from: "D2", to: "R4", cost: 80, deliveryTime: 2, quantity: 1000}
];

let shipments = [
    {id: "SHIP001", origin: "S1", destination: "M1", status: "In Transit", departureDate: "2025-11-05", expectedArrival: "2025-11-10", quantity: 500},
    {id: "SHIP002", origin: "M1", destination: "D1", status: "Delivered", departureDate: "2025-11-01", actualArrival: "2025-11-08", quantity: 1000},
    {id: "SHIP003", origin: "D1", destination: "R1", status: "Pending", departureDate: "2025-11-07", expectedArrival: "2025-11-09", quantity: 300}
];

// Node positions for visualization
let nodePositions = {
    S1: {x: 100, y: 100},
    S2: {x: 100, y: 250},
    S3: {x: 100, y: 400},
    M1: {x: 350, y: 150},
    M2: {x: 350, y: 350},
    D1: {x: 600, y: 150},
    D2: {x: 600, y: 350},
    R1: {x: 800, y: 80},
    R2: {x: 800, y: 200},
    R3: {x: 800, y: 320},
    R4: {x: 800, y: 440}
};

// Navigation and view switching
function showView(viewName) {
    document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.getElementById(viewName).classList.add('active');
    document.querySelector(`[data-view="${viewName}"]`).classList.add('active');

    // Render specific view content
    if (viewName === 'dashboard') renderDashboard();
    if (viewName === 'network') renderNetwork();
    if (viewName === 'routes') renderRouteOptimization();
    if (viewName === 'hierarchy') renderHierarchy();
    if (viewName === 'logistics') renderLogistics();
    if (viewName === 'analytics') renderAnalytics();
    if (viewName === 'manage') renderManage();
}

// Dashboard rendering
function renderDashboard() {
    const metrics = calculateDashboardMetrics();
    const container = document.getElementById('dashboardMetrics');
    container.innerHTML = `
        <div class="metric-card">
            <div class="metric-label">Total Nodes</div>
            <div class="metric-value">${metrics.totalNodes}</div>
            <div class="metric-subtext">${metrics.suppliers} suppliers, ${metrics.manufacturers} manufacturers</div>
        </div>
        <div class="metric-card">
            <div class="metric-label">Total Connections</div>
            <div class="metric-value">${metrics.totalEdges}</div>
            <div class="metric-subtext">Active supply routes</div>
        </div>
        <div class="metric-card">
            <div class="metric-label">Network Efficiency</div>
            <div class="metric-value">${metrics.efficiency}%</div>
            <div class="metric-subtext">Average capacity utilization</div>
        </div>
            <div class="metric-card">
                <div class="metric-label">Total Cost</div>
                <div class="metric-value">Rs ${metrics.totalCost.toLocaleString()}</div>
                <div class="metric-subtext">Aggregate shipping costs</div>
            </div>
    `;

    const summary = document.getElementById('networkSummary');
    summary.innerHTML = `
        <p style="margin-bottom: 12px;"><strong>Average Path Length:</strong> ${metrics.avgPathLength.toFixed(2)} hops</p>
        <p style="margin-bottom: 12px;"><strong>Average Delivery Time:</strong> ${metrics.avgDeliveryTime.toFixed(1)} days</p>
        <p style="margin-bottom: 12px;"><strong>Total Inventory Capacity:</strong> ${metrics.totalCapacity.toLocaleString()} units</p>
        <p style="margin-bottom: 12px;"><strong>Current Load:</strong> ${metrics.totalLoad.toLocaleString()} units (${((metrics.totalLoad / metrics.totalCapacity) * 100).toFixed(1)}% utilization)</p>
    `;
}

function calculateDashboardMetrics() {
    const suppliers = nodes.filter(n => n.type === 'Supplier').length;
    const manufacturers = nodes.filter(n => n.type === 'Manufacturer').length;
    const distributors = nodes.filter(n => n.type === 'Distributor').length;
    const retailers = nodes.filter(n => n.type === 'Retailer').length;
    
    const totalCost = edges.reduce((sum, e) => sum + e.cost, 0);
    const avgDeliveryTime = edges.reduce((sum, e) => sum + e.deliveryTime, 0) / edges.length;
    const totalCapacity = nodes.reduce((sum, n) => sum + n.capacity, 0);
    const totalLoad = nodes.reduce((sum, n) => sum + n.currentLoad, 0);
    const efficiency = ((totalLoad / totalCapacity) * 100).toFixed(1);

    // Calculate average path length using BFS
    let totalPaths = 0;
    let totalLength = 0;
    nodes.forEach(source => {
        const distances = bfsDistances(source.id);
        Object.values(distances).forEach(dist => {
            if (dist > 0 && dist < Infinity) {
                totalPaths++;
                totalLength += dist;
            }
        });
    });
    const avgPathLength = totalPaths > 0 ? totalLength / totalPaths : 0;

    return {
        totalNodes: nodes.length,
        totalEdges: edges.length,
        suppliers,
        manufacturers,
        distributors,
        retailers,
        efficiency,
        totalCost,
        avgPathLength,
        avgDeliveryTime,
        totalCapacity,
        totalLoad
    };
}

function bfsDistances(startId) {
    const distances = {};
    nodes.forEach(n => distances[n.id] = Infinity);
    distances[startId] = 0;

    const queue = [startId];
    while (queue.length > 0) {
        const current = queue.shift();
        const neighbors = edges.filter(e => e.from === current).map(e => e.to);
        
        neighbors.forEach(neighbor => {
            if (distances[neighbor] === Infinity) {
                distances[neighbor] = distances[current] + 1;
                queue.push(neighbor);
            }
        });
    }
    return distances;
}

// Network visualization
function renderNetwork() {
    const canvas = document.getElementById('networkCanvas');
    const ctx = canvas.getContext('2d');
    
    drawNetwork(ctx, canvas, edges, null);

    // Mouse interaction
    let isDragging = false;
    let dragNode = null;
    let offsetX = 0;
    let offsetY = 0;

    canvas.addEventListener('mousedown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        for (let [nodeId, pos] of Object.entries(nodePositions)) {
            const dx = x - pos.x;
            const dy = y - pos.y;
            if (Math.sqrt(dx*dx + dy*dy) < 25) {
                isDragging = true;
                dragNode = nodeId;
                offsetX = dx;
                offsetY = dy;
                break;
            }
        }
    });

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (isDragging && dragNode) {
            nodePositions[dragNode].x = x - offsetX;
            nodePositions[dragNode].y = y - offsetY;
            drawNetwork(ctx, canvas, edges, null);
        } else {
            // Show hover info
            let hoverNode = null;
            for (let [nodeId, pos] of Object.entries(nodePositions)) {
                const dx = x - pos.x;
                const dy = y - pos.y;
                if (Math.sqrt(dx*dx + dy*dy) < 25) {
                    hoverNode = nodes.find(n => n.id === nodeId);
                    break;
                }
            }

            const infoDiv = document.getElementById('nodeInfo');
            if (hoverNode) {
                const utilization = ((hoverNode.currentLoad / hoverNode.capacity) * 100).toFixed(1);
                infoDiv.innerHTML = `
                    <strong>${hoverNode.name}</strong> (${hoverNode.id})<br>
                    <span style="font-size: 13px; color: var(--color-text-secondary);">
                        Type: ${hoverNode.type} | Location: ${hoverNode.location}<br>
                        Capacity: ${hoverNode.currentLoad.toLocaleString()} / ${hoverNode.capacity.toLocaleString()} units (${utilization}%)
                    </span>
                `;
            } else {
                infoDiv.innerHTML = '<em style="color: var(--color-text-secondary); font-size: 13px;">Hover over nodes to see details</em>';
            }
        }
    });

    canvas.addEventListener('mouseup', () => {
        isDragging = false;
        dragNode = null;
    });
}

function drawNetwork(ctx, canvas, edgesToDraw, highlightPath) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw edges
    edgesToDraw.forEach(edge => {
        const fromPos = nodePositions[edge.from];
        const toPos = nodePositions[edge.to];

        const isHighlighted = highlightPath && 
            highlightPath.some((p, i) => i < highlightPath.length - 1 && 
                p === edge.from && highlightPath[i + 1] === edge.to);

        ctx.strokeStyle = isHighlighted ? '#1FB8CD' : 'rgba(119, 124, 124, 0.3)';
        ctx.lineWidth = isHighlighted ? 3 : 1.5;
        ctx.beginPath();
        ctx.moveTo(fromPos.x, fromPos.y);
        ctx.lineTo(toPos.x, toPos.y);
        ctx.stroke();

        // Arrow
        const angle = Math.atan2(toPos.y - fromPos.y, toPos.x - fromPos.x);
        const arrowLength = 10;
        const arrowX = toPos.x - Math.cos(angle) * 30;
        const arrowY = toPos.y - Math.sin(angle) * 30;
        
        ctx.beginPath();
        ctx.moveTo(arrowX, arrowY);
        ctx.lineTo(arrowX - arrowLength * Math.cos(angle - Math.PI / 6), 
                  arrowY - arrowLength * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(arrowX - arrowLength * Math.cos(angle + Math.PI / 6), 
                  arrowY - arrowLength * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fill();

        // Edge label
        if (!isHighlighted) {
            const midX = (fromPos.x + toPos.x) / 2;
            const midY = (fromPos.y + toPos.y) / 2;
            ctx.fillStyle = 'var(--color-text-secondary)';
            ctx.font = '10px var(--font-family-base)';
            ctx.fillText(`Rs ${edge.cost}`, midX + 5, midY - 5);
        }
    });

    // Draw nodes
    nodes.forEach(node => {
        const pos = nodePositions[node.id];
        if (!pos) return;

        const isHighlighted = highlightPath && highlightPath.includes(node.id);

        // Node circle
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, isHighlighted ? 28 : 25, 0, 2 * Math.PI);
        
        if (node.type === 'Supplier') ctx.fillStyle = '#4ade80';
        else if (node.type === 'Manufacturer') ctx.fillStyle = '#60a5fa';
        else if (node.type === 'Distributor') ctx.fillStyle = '#fb923c';
        else ctx.fillStyle = '#f87171';
        
        ctx.fill();
        ctx.strokeStyle = isHighlighted ? '#1FB8CD' : 'rgba(0,0,0,0.2)';
        ctx.lineWidth = isHighlighted ? 3 : 2;
        ctx.stroke();

        // Node label
        ctx.fillStyle = '#000';
        ctx.font = 'bold 12px var(--font-family-base)';
        ctx.textAlign = 'center';
        ctx.fillText(node.id, pos.x, pos.y + 4);

        // Node name below
        ctx.font = '10px var(--font-family-base)';
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-text');
        ctx.fillText(node.name.substring(0, 20), pos.x, pos.y + 45);
    });
}

// Route optimization using Dijkstra's algorithm
function renderRouteOptimization() {
    const originSelect = document.getElementById('routeOrigin');
    const destSelect = document.getElementById('routeDestination');

    originSelect.innerHTML = nodes.map(n => `<option value="${n.id}">${n.id} - ${n.name}</option>`).join('');
    destSelect.innerHTML = nodes.map(n => `<option value="${n.id}">${n.id} - ${n.name}</option>`).join('');

    originSelect.value = 'S1';
    destSelect.value = 'R1';

    const canvas = document.getElementById('routeCanvas');
    const ctx = canvas.getContext('2d');
    drawNetwork(ctx, canvas, edges, null);
}

function findOptimalRoute() {
    const origin = document.getElementById('routeOrigin').value;
    const destination = document.getElementById('routeDestination').value;

    if (origin === destination) {
        alert('Please select different origin and destination');
        return;
    }

    const result = dijkstra(origin, destination);
    displayRouteResult(result, origin, destination);

    // Visualize on canvas
    const canvas = document.getElementById('routeCanvas');
    const ctx = canvas.getContext('2d');
    drawNetwork(ctx, canvas, edges, result.path);
}

function dijkstra(startId, endId) {
    const distances = {};
    const previous = {};
    const unvisited = new Set();

    nodes.forEach(node => {
        distances[node.id] = Infinity;
        previous[node.id] = null;
        unvisited.add(node.id);
    });

    distances[startId] = 0;

    while (unvisited.size > 0) {
        // Find minimum distance node
        let current = null;
        let minDist = Infinity;
        unvisited.forEach(nodeId => {
            if (distances[nodeId] < minDist) {
                minDist = distances[nodeId];
                current = nodeId;
            }
        });

        if (current === null || distances[current] === Infinity) break;

        unvisited.delete(current);

        if (current === endId) break;

        // Update neighbors
        const neighbors = edges.filter(e => e.from === current);
        neighbors.forEach(edge => {
            const alt = distances[current] + edge.cost;
            if (alt < distances[edge.to]) {
                distances[edge.to] = alt;
                previous[edge.to] = current;
            }
        });
    }

    // Reconstruct path
    const path = [];
    let current = endId;
    while (current !== null) {
        path.unshift(current);
        current = previous[current];
    }

    // Calculate total delivery time
    let totalTime = 0;
    for (let i = 0; i < path.length - 1; i++) {
        const edge = edges.find(e => e.from === path[i] && e.to === path[i + 1]);
        if (edge) totalTime += edge.deliveryTime;
    }

    return {
        path: path[0] === startId ? path : [],
        cost: distances[endId],
        deliveryTime: totalTime
    };
}

function displayRouteResult(result, origin, destination) {
    const container = document.getElementById('routeResult');

    if (result.path.length === 0 || result.cost === Infinity) {
        container.innerHTML = `
            <div style="padding: 16px; background-color: rgba(255, 84, 89, 0.1); border: 1px solid var(--color-red-400); border-radius: 8px;">
                <strong>No route found</strong> between ${origin} and ${destination}
            </div>
        `;
        return;
    }

    const originNode = nodes.find(n => n.id === origin);
    const destNode = nodes.find(n => n.id === destination);

    let routeDetails = '<div style="margin-top: 12px;"><strong>Route Details:</strong><br><br>';
    for (let i = 0; i < result.path.length - 1; i++) {
        const fromId = result.path[i];
        const toId = result.path[i + 1];
        const edge = edges.find(e => e.from === fromId && e.to === toId);
        const fromNode = nodes.find(n => n.id === fromId);
        const toNode = nodes.find(n => n.id === toId);
        
        routeDetails += `Step ${i + 1}: ${fromNode.name} → ${toNode.name}<br>`;
        routeDetails += `<span style="color: var(--color-text-secondary); font-size: 13px; margin-left: 20px;">Cost: Rs ${edge.cost}, Time: ${edge.deliveryTime} days</span><br><br>`;
    }
    routeDetails += '</div>';

    container.innerHTML = `
        <div class="route-result">
            <h3 style="margin-bottom: 12px;">Optimal Route Found</h3>
            <p><strong>From:</strong> ${originNode.name} (${origin})</p>
            <p><strong>To:</strong> ${destNode.name} (${destination})</p>
            <p><strong>Total Cost:</strong> Rs ${result.cost}</p>
            <p><strong>Total Delivery Time:</strong> ${result.deliveryTime} days</p>
            <p><strong>Number of Hops:</strong> ${result.path.length - 1}</p>
            <div class="route-path">
                <strong>Path:</strong> ${result.path.join(' → ')}
            </div>
            ${routeDetails}
        </div>
    `;
}

// --- Pagination helpers (for shipments, capacity, and current network) ---
const pagination = {
    shipments: { page: 1, pageSize: 5 },
    capacity: { page: 1, pageSize: 6 },
    network: { nodesPage: 1, nodesPageSize: 6, edgesPage: 1, edgesPageSize: 6 }
};

function paginate(array, page, pageSize) {
    const totalItems = array.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const p = Math.max(1, Math.min(page, totalPages));
    const start = (p - 1) * pageSize;
    return {
        items: array.slice(start, start + pageSize),
        page: p,
        pageSize,
        totalPages,
        totalItems
    };
}

function changePage(section, delta, subkey) {
    if (section === 'shipments') {
        pagination.shipments.page = pagination.shipments.page + delta;
        renderShipmentsTable();
    } else if (section === 'capacity') {
        pagination.capacity.page = pagination.capacity.page + delta;
        renderCapacityTable();
    } else if (section === 'network-nodes') {
        pagination.network.nodesPage = pagination.network.nodesPage + delta;
        displayCurrentNetwork();
    } else if (section === 'network-edges') {
        pagination.network.edgesPage = pagination.network.edgesPage + delta;
        displayCurrentNetwork();
    }
}

// Small runtime verification helper
function certify(msg) {
    console.log('[SCM] ' + msg);
    // Optional visual indicator (keeps DOM small)
    let el = document.getElementById('scm-runtime-status');
    if (!el) {
        el = document.createElement('div');
        el.id = 'scm-runtime-status';
        el.style = 'position:fixed; right:12px; bottom:12px; background:rgba(0,0,0,0.6); color:white; padding:6px 8px; border-radius:6px; font-size:12px; z-index:9999;';
        document.body.appendChild(el);
    }
    el.textContent = msg;
    setTimeout(() => { if (el) el.style.opacity = '0.95'; }, 10);
}

// Hierarchy and tree traversal
function renderHierarchy() {
    buildHierarchyTree();
}

function buildHierarchyTree() {
    const container = document.getElementById('hierarchyTree');
    
    // Build tree structure
    const suppliers = nodes.filter(n => n.type === 'Supplier');
    
    let html = '<div style="padding: 12px;"><strong>Supply Chain Hierarchy</strong><br><br>';
    
    suppliers.forEach(supplier => {
        html += buildTreeNode(supplier, 0);
    });
    
    html += '</div>';
    container.innerHTML = html;
}

function buildTreeNode(node, level) {
    const indent = '  '.repeat(level);
    const utilization = ((node.currentLoad / node.capacity) * 100).toFixed(1);
    
    let html = `${indent}📦 <strong>${node.id}</strong> - ${node.name} (${node.type})<br>`;
    html += `${indent}   <span style="color: var(--color-text-secondary); font-size: 12px;">Location: ${node.location} | Capacity: ${node.currentLoad}/${node.capacity} (${utilization}%)</span><br>`;
    
    // Find children
    const children = edges.filter(e => e.from === node.id).map(e => e.to);
    
    if (children.length > 0) {
        children.forEach(childId => {
            const childNode = nodes.find(n => n.id === childId);
            if (childNode) {
                html += buildTreeNode(childNode, level + 1);
            }
        });
    }
    
    return html;
}

function performDFS() {
    const result = [];
    const visited = new Set();

    function dfs(nodeId) {
        if (visited.has(nodeId)) return;
        visited.add(nodeId);
        
        const node = nodes.find(n => n.id === nodeId);
        result.push(`${node.id} - ${node.name} (${node.type})`);

        const children = edges.filter(e => e.from === nodeId).map(e => e.to);
        children.forEach(childId => dfs(childId));
    }

    // Start from suppliers
    nodes.filter(n => n.type === 'Supplier').forEach(supplier => dfs(supplier.id));

    displayTraversal('Depth-First Search (DFS)', result);
}

function performBFS() {
    const result = [];
    const visited = new Set();
    const queue = [];

    // Start from suppliers
    nodes.filter(n => n.type === 'Supplier').forEach(supplier => {
        queue.push(supplier.id);
        visited.add(supplier.id);
    });

    while (queue.length > 0) {
        const currentId = queue.shift();
        const node = nodes.find(n => n.id === currentId);
        result.push(`${node.id} - ${node.name} (${node.type})`);

        const children = edges.filter(e => e.from === currentId).map(e => e.to);
        children.forEach(childId => {
            if (!visited.has(childId)) {
                visited.add(childId);
                queue.push(childId);
            }
        });
    }

    displayTraversal('Breadth-First Search (BFS)', result);
}

function displayTraversal(title, result) {
    const container = document.getElementById('traversalOutput');
    let html = `<div class="traversal-output">`;
    html += `<strong>${title} Result:</strong><br><br>`;
    result.forEach((item, index) => {
        html += `${index + 1}. ${item}<br>`;
    });
    html += `<br><strong>Total nodes visited:</strong> ${result.length}</div>`;
    container.innerHTML = html;
}

// Logistics management (paginated)
function renderLogistics() {
    renderShipmentsTable();
    renderCapacityTable();
    certify('renderLogistics executed');
}

function renderShipmentsTable() {
    const { items, page, totalPages } = paginate(shipments, pagination.shipments.page, pagination.shipments.pageSize);
    const shipmentsTable = document.getElementById('shipmentsTable');

    let html = `
        <thead>
            <tr>
                <th>Shipment ID</th>
                <th>Origin</th>
                <th>Destination</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Departure</th>
                <th>Arrival</th>
            </tr>
        </thead>
        <tbody>
    `;

    items.forEach(shipment => {
        const originNode = nodes.find(n => n.id === shipment.origin) || { name: shipment.origin };
        const destNode = nodes.find(n => n.id === shipment.destination) || { name: shipment.destination };
        const statusClass = shipment.status.toLowerCase().replace(' ', '-');
        const arrival = shipment.actualArrival || shipment.expectedArrival;
        
        html += `
            <tr>
                <td><strong>${shipment.id}</strong></td>
                <td>${originNode.name}</td>
                <td>${destNode.name}</td>
                <td>${shipment.quantity} units</td>
                <td><span class="status-badge status-${statusClass}">${shipment.status}</span></td>
                <td>${shipment.departureDate}</td>
                <td>${arrival}</td>
            </tr>
        `;
    });

    html += '</tbody>';
    shipmentsTable.innerHTML = html;

    // pagination controls
    const controlsId = 'shipmentsPaginationControls';
    let controls = document.getElementById(controlsId);
    if (!controls) {
        controls = document.createElement('div');
        controls.id = controlsId;
        controls.style = 'margin-top:8px; display:flex; gap:8px; align-items:center;';
        shipmentsTable.parentNode.insertBefore(controls, shipmentsTable.nextSibling);
    }
    controls.innerHTML = `
        <button ${page <= 1 ? 'disabled' : ''} onclick="changePage('shipments', -1)">◀ Prev</button>
        <div style="font-size:13px;">Page ${page} / ${totalPages}</div>
        <button ${page >= totalPages ? 'disabled' : ''} onclick="changePage('shipments', 1)">Next ▶</button>
    `;
}

function renderCapacityTable() {
    const { items, page, totalPages } = paginate(nodes, pagination.capacity.page, pagination.capacity.pageSize);
    const capacityTable = document.getElementById('capacityTable');
    let html = `
        <thead>
            <tr>
                <th>Node ID</th>
                <th>Name</th>
                <th>Type</th>
                <th>Location</th>
                <th>Current Load</th>
                <th>Capacity</th>
                <th>Utilization</th>
            </tr>
        </thead>
        <tbody>
    `;

    items.forEach(node => {
        const utilization = ((node.currentLoad / node.capacity) * 100).toFixed(1);
        const utilizationColor = utilization > 80 ? 'var(--color-red-400)' : 
                                utilization > 60 ? 'var(--color-orange-400)' : 
                                'var(--color-primary)';
        
        html += `
            <tr>
                <td><strong>${node.id}</strong></td>
                <td>${node.name}</td>
                <td>${node.type}</td>
                <td>${node.location}</td>
                <td>${node.currentLoad.toLocaleString()}</td>
                <td>${node.capacity.toLocaleString()}</td>
                <td><span style="color: ${utilizationColor}; font-weight: 600;">${utilization}%</span></td>
            </tr>
        `;
    });

    html += '</tbody>';
    capacityTable.innerHTML = html;

    const controlsId = 'capacityPaginationControls';
    let controls = document.getElementById(controlsId);
    if (!controls) {
        controls = document.createElement('div');
        controls.id = controlsId;
        controls.style = 'margin-top:8px; display:flex; gap:8px; align-items:center;';
        capacityTable.parentNode.insertBefore(controls, capacityTable.nextSibling);
    }
    controls.innerHTML = `
        <button ${page <= 1 ? 'disabled' : ''} onclick="changePage('capacity', -1)">◀ Prev</button>
        <div style="font-size:13px;">Page ${page} / ${totalPages}</div>
        <button ${page >= totalPages ? 'disabled' : ''} onclick="changePage('capacity', 1)">Next ▶</button>
    `;
}

// Analytics
function renderAnalytics() {
    const metrics = calculateAnalyticsMetrics();
    
    const metricsContainer = document.getElementById('analyticsMetrics');
    metricsContainer.innerHTML = `
        <div class="metric-card">
            <div class="metric-label">Avg Delivery Time</div>
            <div class="metric-value">${metrics.avgDeliveryTime.toFixed(1)}</div>
            <div class="metric-subtext">days per shipment</div>
        </div>
        <div class="metric-card">
            <div class="metric-label">Avg Cost per Edge</div>
            <div class="metric-value">Rs ${metrics.avgCost.toFixed(0)}</div>
            <div class="metric-subtext">shipping cost average</div>
        </div>
        <div class="metric-card">
            <div class="metric-label">Network Density</div>
            <div class="metric-value">${metrics.networkDensity}%</div>
            <div class="metric-subtext">connection ratio</div>
        </div>
        <div class="metric-card">
            <div class="metric-label">Throughput</div>
            <div class="metric-value">${metrics.throughput.toLocaleString()}</div>
            <div class="metric-subtext">units in transit</div>
        </div>
    `;

    const detailsContainer = document.getElementById('performanceDetails');
    detailsContainer.innerHTML = `
        <h3 style="margin-bottom: 16px;">Cost Distribution by Entity Type</h3>
        <div style="margin-bottom: 24px;">
            <p style="margin-bottom: 8px;"><strong>Suppliers → Manufacturers:</strong> Rs ${metrics.supplierCost.toLocaleString()} (${metrics.supplierCostPct}%)</p>
            <p style="margin-bottom: 8px;"><strong>Manufacturers → Distributors:</strong> Rs ${metrics.manufacturerCost.toLocaleString()} (${metrics.manufacturerCostPct}%)</p>
            <p style="margin-bottom: 8px;"><strong>Distributors → Retailers:</strong> Rs ${metrics.distributorCost.toLocaleString()} (${metrics.distributorCostPct}%)</p>
        </div>

        <h3 style="margin-bottom: 16px;">Capacity Analysis</h3>
        <div style="margin-bottom: 24px;">
            <p style="margin-bottom: 8px;"><strong>Suppliers:</strong> ${metrics.supplierUtilization}% average utilization</p>
            <p style="margin-bottom: 8px;"><strong>Manufacturers:</strong> ${metrics.manufacturerUtilization}% average utilization</p>
            <p style="margin-bottom: 8px;"><strong>Distributors:</strong> ${metrics.distributorUtilization}% average utilization</p>
            <p style="margin-bottom: 8px;"><strong>Retailers:</strong> ${metrics.retailerUtilization}% average utilization</p>
        </div>

        <h3 style="margin-bottom: 16px;">Network Efficiency</h3>
        <p>The supply chain network has ${nodes.length} nodes and ${edges.length} connections. The average path length is ${metrics.avgPathLength.toFixed(2)} hops, indicating ${metrics.avgPathLength < 3 ? 'efficient' : 'moderate'} connectivity between entities.</p>
    `;
}

function calculateAnalyticsMetrics() {
    const totalCost = edges.reduce((sum, e) => sum + e.cost, 0);
    const avgCost = totalCost / edges.length;
    const avgDeliveryTime = edges.reduce((sum, e) => sum + e.deliveryTime, 0) / edges.length;

    const supplierEdges = edges.filter(e => nodes.find(n => n.id === e.from && n.type === 'Supplier'));
    const manufacturerEdges = edges.filter(e => nodes.find(n => n.id === e.from && n.type === 'Manufacturer'));
    const distributorEdges = edges.filter(e => nodes.find(n => n.id === e.from && n.type === 'Distributor'));

    const supplierCost = supplierEdges.reduce((sum, e) => sum + e.cost, 0);
    const manufacturerCost = manufacturerEdges.reduce((sum, e) => sum + e.cost, 0);
    const distributorCost = distributorEdges.reduce((sum, e) => sum + e.cost, 0);

    const supplierCostPct = ((supplierCost / totalCost) * 100).toFixed(1);
    const manufacturerCostPct = ((manufacturerCost / totalCost) * 100).toFixed(1);
    const distributorCostPct = ((distributorCost / totalCost) * 100).toFixed(1);

    const getUtilization = (type) => {
        const nodesOfType = nodes.filter(n => n.type === type);
        if (nodesOfType.length === 0) return 0;
        const avgUtil = nodesOfType.reduce((sum, n) => sum + (n.currentLoad / n.capacity), 0) / nodesOfType.length;
        return (avgUtil * 100).toFixed(1);
    };

    const maxPossibleEdges = nodes.length * (nodes.length - 1);
    const networkDensity = ((edges.length / maxPossibleEdges) * 100).toFixed(1);

    const throughput = edges.reduce((sum, e) => sum + e.quantity, 0);

    let totalPathLength = 0;
    let pathCount = 0;
    nodes.forEach(source => {
        const distances = bfsDistances(source.id);
        Object.values(distances).forEach(dist => {
            if (dist > 0 && dist < Infinity) {
                totalPathLength += dist;
                pathCount++;
            }
        });
    });
    const avgPathLength = pathCount > 0 ? totalPathLength / pathCount : 0;

    return {
        avgCost,
        avgDeliveryTime,
        supplierCost,
        manufacturerCost,
        distributorCost,
        supplierCostPct,
        manufacturerCostPct,
        distributorCostPct,
        supplierUtilization: getUtilization('Supplier'),
        manufacturerUtilization: getUtilization('Manufacturer'),
        distributorUtilization: getUtilization('Distributor'),
        retailerUtilization: getUtilization('Retailer'),
        networkDensity,
        throughput,
        avgPathLength
    };
}

// Manage network
function renderManage() {
    populateNodeSelects();
    displayCurrentNetwork();
}

function populateNodeSelects() {
    const fromSelect = document.getElementById('edgeFrom');
    const toSelect = document.getElementById('edgeTo');

    const options = nodes.map(n => `<option value="${n.id}">${n.id} - ${n.name}</option>`).join('');
    fromSelect.innerHTML = options;
    toSelect.innerHTML = options;
}

function addNode() {
    const id = document.getElementById('nodeId').value.trim();
    const name = document.getElementById('nodeName').value.trim();
    const type = document.getElementById('nodeType').value;
    const location = document.getElementById('nodeLocation').value.trim();
    const capacity = parseInt(document.getElementById('nodeCapacity').value);

    if (!id || !name || !location || !capacity) {
        alert('Please fill all fields');
        return;
    }

    if (nodes.find(n => n.id === id)) {
        alert('Node ID already exists');
        return;
    }

    nodes.push({
        id,
        name,
        type,
        location,
        capacity,
        currentLoad: 0
    });

    // Add position for visualization
    nodePositions[id] = {
        x: 100 + Math.random() * 700,
        y: 100 + Math.random() * 400
    };

    alert('Node added successfully!');
    document.getElementById('nodeId').value = '';
    document.getElementById('nodeName').value = '';
    document.getElementById('nodeLocation').value = '';
    document.getElementById('nodeCapacity').value = '';

    populateNodeSelects();
    displayCurrentNetwork();
}

function addEdge() {
    const from = document.getElementById('edgeFrom').value;
    const to = document.getElementById('edgeTo').value;
    const cost = parseInt(document.getElementById('edgeCost').value);
    const deliveryTime = parseInt(document.getElementById('edgeTime').value);
    const quantity = parseInt(document.getElementById('edgeQuantity').value);

    if (!from || !to || !cost || !deliveryTime || !quantity) {
        alert('Please fill all fields');
        return;
    }

    if (from === to) {
        alert('From and To must be different');
        return;
    }

    if (edges.find(e => e.from === from && e.to === to)) {
        alert('Edge already exists');
        return;
    }

    edges.push({
        from,
        to,
        cost,
        deliveryTime,
        quantity
    });

    alert('Edge added successfully!');
    document.getElementById('edgeCost').value = '';
    document.getElementById('edgeTime').value = '';
    document.getElementById('edgeQuantity').value = '';

    displayCurrentNetwork();
}

function displayCurrentNetwork() {
    const container = document.getElementById('currentNetwork');
    
    // Paginate nodes
    const nodesPage = paginate(nodes, pagination.network.nodesPage, pagination.network.nodesPageSize);
    const edgesPage = paginate(edges, pagination.network.edgesPage, pagination.network.edgesPageSize);

    let html = `<h3 style="margin-bottom: 12px;">Nodes (${nodes.length})</h3>`;
    html += '<div style="max-height: 200px; overflow-y: auto; margin-bottom: 8px;">';
    nodesPage.items.forEach(node => {
        html += `<p style="font-size: 13px; margin-bottom: 4px;\"><strong>${node.id}</strong> - ${node.name} (${node.type}, ${node.location})</p>`;
    });
    html += '</div>';

    html += `<div style="display:flex; gap:8px; align-items:center; margin-bottom:18px;">`;
    html += `<button ${nodesPage.page <= 1 ? 'disabled' : ''} onclick="changePage('network-nodes', -1)">◀ Prev</button>`;
    html += `<div style="font-size:13px;">Page ${nodesPage.page} / ${nodesPage.totalPages}</div>`;
    html += `<button ${nodesPage.page >= nodesPage.totalPages ? 'disabled' : ''} onclick="changePage('network-nodes', 1)">Next ▶</button>`;
    html += `</div>`;

    html += `<h3 style="margin-bottom: 12px;">Edges (${edges.length})</h3>`;
    html += '<div style="max-height: 200px; overflow-y: auto; margin-bottom: 8px;">';
    edgesPage.items.forEach(edge => {
    html += `<p style="font-size: 13px; margin-bottom: 4px;">${edge.from} → ${edge.to}: Rs ${edge.cost}, ${edge.deliveryTime} days, ${edge.quantity} units</p>`;
    });
    html += '</div>';

    html += `<div style="display:flex; gap:8px; align-items:center;">`;
    html += `<button ${edgesPage.page <= 1 ? 'disabled' : ''} onclick="changePage('network-edges', -1)">◀ Prev</button>`;
    html += `<div style="font-size:13px;">Page ${edgesPage.page} / ${edgesPage.totalPages}</div>`;
    html += `<button ${edgesPage.page >= edgesPage.totalPages ? 'disabled' : ''} onclick="changePage('network-edges', 1)">Next ▶</button>`;
    html += `</div>`;

    container.innerHTML = html;
    certify('displayCurrentNetwork executed');
}

// Initialize app once DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            const viewName = this.getAttribute('data-view');
            showView(viewName);
        });
    });

    // Initial view
    renderDashboard();
});
