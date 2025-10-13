import { getUserFromReq } from '../../../lib/auth';

export default async function handler(req, res) {
  const user = await getUserFromReq(req);
  if (!user) {
    return res.status(401).json({
      error: 'unauthorized'
    });
  }
  res.json(user);
}
