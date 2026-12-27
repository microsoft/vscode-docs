import { createCanvas, CanvasError, joinSession } from '@microsoft/copilot-sdk/extension';
import { articleCanvasOptions } from './article-canvas.mjs';

let session;
const articleCanvas = createCanvas(articleCanvasOptions({ getSession: () => session, CanvasError }));
session = await joinSession({ canvases: { definitions: [articleCanvas] } });
