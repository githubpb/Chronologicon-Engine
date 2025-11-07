const { HistoricalEvent } = require('../models');

async function buildTree(rootId){
  const root = await HistoricalEvent.findByPk(rootId);
  if(!root) return null;

  async function build(node){
    const children = await HistoricalEvent.findAll({ where: { parent_event_id: node.event_id } });
    const out = {
      event_id: node.event_id,
      event_name: node.event_name,
      description: node.description,
      start_date: node.start_date,
      end_date: node.end_date,
      duration_minutes: node.duration_minutes,
      parent_event_id: node.parent_event_id,
      children: []
    };
    for(const c of children){
      out.children.push(await build(c));
    }
    return out;
  }

  return build(root);
}

async function getTimeline(req, res){
  const { rootEventId } = req.params;
  const tree = await buildTree(rootEventId);
  if(!tree) return res.status(404).json({ error: 'Root event not found' });
  res.json(tree);
}

module.exports = { getTimeline, buildTree };
