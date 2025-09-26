<script src="https://cdn.jsdelivr.net/npm/mermaid@10.6.1/dist/mermaid.min.js"></script>
<script>
  document.addEventListener('DOMContentLoaded', function() {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'default',
      securityLevel: 'loose',
      flowchart: {
        useMaxWidth: true,
        htmlLabels: true
      },
      themeVariables: {
        primaryColor: '#ff6b6b',
        primaryTextColor: '#24292e',
        primaryBorderColor: '#d0d7de',
        lineColor: '#656d76',
        secondaryColor: '#f6f8fa',
        tertiaryColor: '#ffffff'
      }
    });
    
    // Find all mermaid code blocks and render them
    const mermaidBlocks = document.querySelectorAll('pre code.language-mermaid, pre code.mermaid, pre.mermaid code');
    const processedElements = [];
    
    mermaidBlocks.forEach(function(block, index) {
      let mermaidCode = block.textContent || block.innerText;
      
      // Decode HTML entities that Pandoc might have escaped
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = mermaidCode;
      mermaidCode = tempDiv.textContent || tempDiv.innerText;
      
      const mermaidDiv = document.createElement('div');
      mermaidDiv.className = 'mermaid';
      mermaidDiv.id = 'mermaid-' + index;
      mermaidDiv.textContent = mermaidCode;
      
      // Replace the code block with the mermaid div
      block.parentNode.parentNode.replaceChild(mermaidDiv, block.parentNode);
      processedElements.push(mermaidDiv);
    });
    
    // Manually initialize all processed mermaid elements
    if (processedElements.length > 0) {
      try {
        mermaid.init(undefined, processedElements);
      } catch (error) {
        console.error('Mermaid initialization failed:', error);
      }
    }
  });
</script>