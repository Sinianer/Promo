const photoData = {
    mountain: {
        title: '云上取景',
        src: './assets/mountain-photographer.png',
        meta: '示例作品 · 横向构图',
        orientation: 'landscape',
        critiques: {
            composition: {
                good: '人物被放在右侧岩脊的末端，前景斜线自然把视线推向他，再由人物的朝向带回远山。主体虽小，但位置明确，画面因此有了“人在观看世界”的尺度感。',
                improve: '右上区域同时出现最亮的天空和人物，视觉重量略显拥挤。可以在拍摄时向左移动半步，或后期略裁去右侧，让人物与画面边缘之间多留一点呼吸。',
                exercise: '下次面对大场景时，先不拍。分别尝试把人物放在画面的 1/3、1/5 和正中央，再比较哪一种位置最符合你想表达的孤独感或探索感。'
            },
            light: {
                good: '逆光把远山逐层拉开，云雾中的明暗过渡保留得比较完整，前景的深色岩石也让画面有了稳定的落脚点。',
                improve: '天空最亮处稍微抢走了人物的注意力。可以适度压低高光，同时局部提亮人物背包和相机，让主体在保持剪影感的前提下多一点细节。',
                exercise: '尝试用同一张原片制作两个版本：一个保留清晨的暖色，一个转为低饱和冷调。只调整色温和高光，观察情绪如何改变。'
            },
            story: {
                good: '人物不是在摆姿势，而是在做一件明确的事。相机、山脊和远方共同构成了一个正在发生的瞬间，观者很容易把自己代入其中。',
                improve: '目前故事更接近“到达”，还缺少一点“为什么在这里”的线索。如果现场允许，可以等待人物举起相机、风吹动衣角或云层打开的瞬间，让动作更有决定性。',
                exercise: '围绕同一地点拍三张：到达前、正在拍摄、拍摄结束。把它们排成一组，练习用动作变化建立短叙事。'
            }
        }
    },
    alley: {
        title: '巷口晨光',
        src: './assets/old-city-light.png',
        meta: '示例作品 · 竖向构图',
        orientation: 'portrait',
        critiques: {
            composition: {
                good: '拱门形成天然画框，街道和墙面透视线把注意力集中到行人身上。暗部占比很大，但中间的亮区足够明确，空间纵深因此很强。',
                improve: '右侧墙面信息量较重，容易与人物争夺注意力。可以略微向左调整机位，让亮线更直接地落在人物行进方向上。',
                exercise: '在类似巷道里固定机位，等待人物分别出现在近景、中景和远景。比较人物大小如何改变空间感和故事距离。'
            },
            light: {
                good: '冷暗环境中的暖光是画面的核心语言，地面反光让光线从墙面延伸到人物脚下，形成了完整的明暗路径。',
                improve: '最亮的墙体略接近过曝，可以压低局部高光并保留砖墙质感。暗部不必全部提亮，否则会削弱光束带来的戏剧性。',
                exercise: '只用黑白调整重新处理一次，重点观察高光、人物和暗部三者的层级，而不是依赖暖色制造氛围。'
            },
            story: {
                good: '孤身行人和空巷形成了清晰关系，光线像一个出口，让画面天然带有“走向某处”的叙事方向。',
                improve: '人物姿态略显平稳，如果能等到迈步幅度更大、回头或经过光束中心的瞬间，故事会更具张力。',
                exercise: '为这张照片写一句不超过十五个字的标题，再回到同一地点补拍一张能够回应这个标题的画面。'
            }
        }
    },
    lake: {
        title: '冬湖来信',
        src: './assets/winter-lake.png',
        meta: '示例作品 · 横向构图',
        orientation: 'landscape',
        critiques: {
            composition: {
                good: '左侧大树提供了稳定锚点，右侧飞鸟把视线带向远方，湖面倒影则把上下空间连接起来。整体平静，但并不呆板。',
                improve: '树干与岸线的暗部面积稍大，左下角显得偏沉。可以适度裁去底部，或在拍摄时向右移动，让树与远处教堂形成更清楚的呼应。',
                exercise: '以树为固定主体，分别使用横构图和竖构图拍摄。每次只保留一个陪体，练习减少画面中的次要信息。'
            },
            light: {
                good: '低饱和暮色很适合这个安静场景，天空的暖灰与湖面的冷灰保持了克制的色彩关系。',
                improve: '中间远景的层次略平，可以轻微增加局部对比，让教堂和水岸获得一点结构，但不要破坏整体柔和感。',
                exercise: '限制自己只使用三个色彩范围进行后期：暖灰、冷灰和深褐。观察色彩越少时，形状与节奏是否更突出。'
            },
            story: {
                good: '飞鸟是非常有效的时间线索，它让静止的树与湖面获得了短暂的流动，也让画面有“季节正在经过”的意味。',
                improve: '如果鸟群与树冠之间的距离更紧凑，叙事联系会更强。拍摄时可以连续观察鸟群路线，等待它们进入更有关系的位置。',
                exercise: '连续一周在相近时间拍摄同一棵树，每天只选一张，最后用七张照片讲述天气与季节的变化。'
            }
        }
    }
};

const focusLabels = {
    composition: '构图与视觉动线',
    light: '光影与色彩',
    story: '情绪与叙事'
};

const state = {
    currentPhoto: 'mountain',
    result: null,
    editing: false
};

const elements = {
    photoThumbs: [...document.querySelectorAll('.photo-thumb')],
    stageImage: document.getElementById('stageImage'),
    stageCanvas: document.getElementById('stageCanvas'),
    stageTitle: document.getElementById('stageTitle'),
    stageMeta: document.getElementById('stageMeta'),
    zoomRange: document.getElementById('zoomRange'),
    zoomLabel: document.getElementById('zoomLabel'),
    fitButton: document.getElementById('fitButton'),
    originalButton: document.getElementById('originalButton'),
    panelForm: document.getElementById('panelForm'),
    loadingState: document.getElementById('loadingState'),
    resultState: document.getElementById('resultState'),
    loadingMessage: document.getElementById('loadingMessage'),
    progressBar: document.getElementById('progressBar'),
    progressText: document.getElementById('progressText'),
    generateButton: document.getElementById('generateButton'),
    regenerateButton: document.getElementById('regenerateButton'),
    resultContent: document.getElementById('resultContent'),
    copyButton: document.getElementById('copyButton'),
    cardButton: document.getElementById('cardButton'),
    editResultButton: document.getElementById('editResultButton'),
    cardDialog: document.getElementById('cardDialog'),
    closeDialogButton: document.getElementById('closeDialogButton'),
    dialogBackButton: document.getElementById('dialogBackButton'),
    downloadCardButton: document.getElementById('downloadCardButton'),
    cardImage: document.getElementById('cardImage'),
    cardTitle: document.getElementById('cardTitle'),
    cardQuote: document.getElementById('cardQuote'),
    cardSuggestion: document.getElementById('cardSuggestion'),
    cardDate: document.getElementById('cardDate'),
    toast: document.getElementById('toast')
};

function getCurrentPhoto() {
    return photoData[state.currentPhoto];
}

function getSelectedFocuses() {
    return [...document.querySelectorAll('input[name="focus"]:checked')].map(input => input.value);
}

function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add('is-visible');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
        elements.toast.classList.remove('is-visible');
    }, 2200);
}

function selectPhoto(photoKey) {
    if (!photoData[photoKey]) return;

    state.currentPhoto = photoKey;
    state.result = null;
    state.editing = false;
    const photo = getCurrentPhoto();

    elements.photoThumbs.forEach(button => {
        const active = button.dataset.photo === photoKey;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
    });

    elements.stageImage.classList.add('is-changing');
    window.setTimeout(() => {
        elements.stageImage.src = photo.src;
        elements.stageTitle.textContent = photo.title;
        elements.stageMeta.textContent = photo.meta;
        elements.stageImage.classList.remove('is-changing');
        setZoom(photo.orientation === 'portrait' ? 54 : 58);
    }, 170);

    showForm();
}

function setZoom(value) {
    const zoom = Number(value);
    elements.zoomRange.value = String(zoom);
    elements.zoomLabel.textContent = `${zoom}%`;
    elements.stageImage.style.width = `${zoom}%`;
}

function showForm() {
    elements.panelForm.hidden = false;
    elements.loadingState.hidden = true;
    elements.resultState.hidden = true;
}

function showLoading() {
    elements.panelForm.hidden = true;
    elements.loadingState.hidden = false;
    elements.resultState.hidden = true;
}

function showResult() {
    elements.panelForm.hidden = true;
    elements.loadingState.hidden = true;
    elements.resultState.hidden = false;
}

function buildResult() {
    const photo = getCurrentPhoto();
    const focuses = getSelectedFocuses();
    const primary = photo.critiques[focuses[0]];
    const focusText = focuses.map(key => focusLabels[key]).join('、');
    const combinedGood = focuses.map(key => photo.critiques[key].good).join(' ');
    const combinedImprove = focuses.map(key => photo.critiques[key].improve).join(' ');
    const exercises = focuses.map(key => photo.critiques[key].exercise).join(' ');
    const opening = `我们来看这张《${photo.title}》。第一眼看过去，画面最吸引人的地方，不只是景色本身，而是主体和环境之间的关系。今天可以重点从${focusText}这几个方向来讲。`;
    const strength = `先说做得好的地方。${combinedGood} 这些部分已经把观看顺序建立起来了，所以观众不会迷失在画面里。`;
    const adjustment = `接下来可以再往前推一步。${combinedImprove} 调整的时候不用把画面做得更满，重点是让主体、亮部和环境之间的优先级更清楚。`;
    const practice = `最后给一个练习建议。${exercises} 下次拍摄时，可以先想清楚希望观众第一眼看到什么，再决定哪些细节要保留，哪些细节可以压低。这样照片会更有方向感。`;
    const ending = '整体来说，这张作品已经有不错的观看入口。继续沿着这个方向练习，画面会更稳，也会更有自己的表达。';

    return {
        opening,
        strength,
        adjustment,
        practice,
        ending,
        focuses
    };
}

function renderResult() {
    const result = state.result;
    const blocks = [
        ['01', '开场口播', result.opening],
        ['02', '讲清优点', result.strength],
        ['03', '提出调整', result.adjustment],
        ['04', '收束练习', `${result.practice} ${result.ending}`]
    ];

    elements.resultContent.innerHTML = blocks.map(([index, title, content]) => `
        <section class="result-block" data-index="${index}">
            <h4>${title}</h4>
            <p data-result-key="${index}">${content}</p>
        </section>
    `).join('');
}

function startGeneration() {
    const focuses = getSelectedFocuses();
    if (!focuses.length) {
        showToast('请至少选择一个点评方向');
        return;
    }

    showLoading();
    const steps = [
        { percent: 18, text: '分析画面结构 · 18%', message: '先看主体与环境的关系' },
        { percent: 46, text: '辨认光影层次 · 46%', message: '再看视线从哪里进入画面' },
        { percent: 74, text: '组织口播语言 · 74%', message: '把观察整理成自然的讲评语气' },
        { percent: 100, text: '讲评完成 · 100%', message: '讲评逐字稿已经准备好了' }
    ];

    steps.forEach((step, index) => {
        window.setTimeout(() => {
            elements.progressBar.style.width = `${step.percent}%`;
            elements.progressText.textContent = step.text;
            elements.loadingMessage.textContent = step.message;
        }, index * 700);
    });

    window.setTimeout(() => {
        state.result = buildResult();
        renderResult();
        showResult();
    }, 3000);
}

function redirectRetiredGuideHash() {
    if (window.location.hash !== '#guide') return;

    const demoSection = document.getElementById('demo');
    if (!demoSection) return;

    const moveToExperience = () => {
        history.replaceState(null, '', `${window.location.pathname}${window.location.search}#demo`);
        demoSection.scrollIntoView();
    };

    window.setTimeout(moveToExperience, 0);
    window.addEventListener('load', () => window.setTimeout(moveToExperience, 80), { once: true });
}

redirectRetiredGuideHash();

function collectResultText() {
    const sections = [...elements.resultContent.querySelectorAll('.result-block')];
    return sections
        .map(section => section.querySelector('p')?.textContent.trim())
        .filter(Boolean)
        .join('\n\n');
}

async function copyResult() {
    try {
        await navigator.clipboard.writeText(collectResultText());
        showToast('逐字稿已复制');
    } catch {
        const textarea = document.createElement('textarea');
        textarea.value = collectResultText();
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        textarea.remove();
        showToast('逐字稿已复制');
    }
}

function toggleResultEditing() {
    state.editing = !state.editing;
    elements.resultContent.querySelectorAll('.result-block p').forEach(paragraph => {
        paragraph.contentEditable = String(state.editing);
    });
    elements.editResultButton.textContent = state.editing ? '完成修改' : '修改口播稿';
    showToast(state.editing ? '现在可以把口播改得更像老师本人' : '口播稿修改已保留在当前页面');
}

function openCardDialog() {
    const photo = getCurrentPhoto();
    const resultBlocks = [...elements.resultContent.querySelectorAll('.result-block p')];
    elements.cardImage.src = photo.src;
    elements.cardTitle.textContent = photo.title;
    elements.cardQuote.textContent = summarizeForCard(resultBlocks[0]?.textContent.trim() || state.result.opening, 74);
    elements.cardSuggestion.textContent = summarizeForCard(resultBlocks[2]?.textContent.trim() || state.result.adjustment, 96);
    elements.cardDate.textContent = new Intl.DateTimeFormat('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(new Date());
    elements.cardDialog.showModal();
}

function summarizeForCard(text, maxLength) {
    const normalized = text.replace(/\s+/g, ' ').trim();
    if (normalized.length <= maxLength) return normalized;
    const candidate = normalized.slice(0, maxLength);
    const punctuationIndex = Math.max(
        candidate.lastIndexOf('。'),
        candidate.lastIndexOf('；'),
        candidate.lastIndexOf('，')
    );

    if (punctuationIndex > maxLength * 0.55) {
        return `${candidate.slice(0, punctuationIndex + 1)}…`;
    }

    return `${candidate.replace(/[，。；、\s]*$/, '')}…`;
}

function closeCardDialog() {
    elements.cardDialog.close();
}

function wrapCanvasText(context, text, x, y, maxWidth, lineHeight, maxLines = 8) {
    const characters = [...text];
    let line = '';
    let lineCount = 0;

    for (let index = 0; index < characters.length; index += 1) {
        const testLine = line + characters[index];
        if (context.measureText(testLine).width > maxWidth && line) {
            context.fillText(line, x, y);
            line = characters[index];
            y += lineHeight;
            lineCount += 1;
            if (lineCount >= maxLines - 1) {
                line += '…';
                break;
            }
        } else {
            line = testLine;
        }
    }

    context.fillText(line, x, y);
    return y + lineHeight;
}

function loadImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = src;
    });
}

function drawCoverImage(context, image, x, y, width, height) {
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    const offsetX = x + (width - drawWidth) / 2;
    const offsetY = y + (height - drawHeight) / 2;
    context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
}

async function downloadCard() {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 1800;
    const context = canvas.getContext('2d');
    const photo = getCurrentPhoto();
    const resultBlocks = [...elements.resultContent.querySelectorAll('.result-block p')];

    context.fillStyle = '#e8e2d6';
    context.fillRect(0, 0, canvas.width, canvas.height);

    try {
        const image = await loadImage(photo.src);
        context.save();
        context.beginPath();
        context.rect(70, 70, 1260, 760);
        context.clip();
        drawCoverImage(context, image, 70, 70, 1260, 760);
        context.restore();
    } catch {
        context.fillStyle = '#252521';
        context.fillRect(70, 70, 1260, 760);
    }

    context.fillStyle = '#171714';
    context.font = '24px Microsoft YaHei';
    context.fillText('AI观片室 · 讲评卡片', 92, 900);
    context.textAlign = 'right';
    context.fillText(elements.cardDate.textContent, 1308, 900);
    context.textAlign = 'left';
    context.strokeStyle = '#8f8a80';
    context.beginPath();
    context.moveTo(92, 930);
    context.lineTo(1308, 930);
    context.stroke();

    context.font = 'bold 72px SimSun';
    context.fillText(photo.title, 92, 1040);

    context.fillStyle = '#6f1114';
    context.font = 'bold 34px SimSun';
    let nextY = wrapCanvasText(
        context,
        resultBlocks[0]?.textContent.trim() || state.result.opening,
        92,
        1130,
        1216,
        56,
        6
    );

    context.fillStyle = '#292824';
    context.font = '28px SimSun';
    nextY += 34;
    wrapCanvasText(
        context,
        resultBlocks[2]?.textContent.trim() || state.result.adjustment,
        92,
        nextY,
        1216,
        48,
        8
    );

    context.fillStyle = '#59564f';
    context.font = '20px Consolas';
    context.fillText('SEE · THINK · RESPOND', 92, 1730);

    const link = document.createElement('a');
    link.download = `${photo.title}-讲评卡片.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('讲评卡片已生成');
}

elements.photoThumbs.forEach(button => {
    button.addEventListener('click', () => selectPhoto(button.dataset.photo));
});

elements.zoomRange.addEventListener('input', event => setZoom(event.target.value));
elements.fitButton.addEventListener('click', () => {
    setZoom(getCurrentPhoto().orientation === 'portrait' ? 54 : 58);
});
elements.originalButton.addEventListener('click', () => window.open(getCurrentPhoto().src, '_blank', 'noopener'));

elements.generateButton.addEventListener('click', startGeneration);
elements.regenerateButton.addEventListener('click', showForm);
elements.copyButton.addEventListener('click', copyResult);
elements.editResultButton.addEventListener('click', toggleResultEditing);
elements.cardButton.addEventListener('click', openCardDialog);
elements.closeDialogButton.addEventListener('click', closeCardDialog);
elements.dialogBackButton.addEventListener('click', closeCardDialog);
elements.downloadCardButton.addEventListener('click', downloadCard);
elements.cardDialog.addEventListener('click', event => {
    if (event.target === elements.cardDialog) closeCardDialog();
});
