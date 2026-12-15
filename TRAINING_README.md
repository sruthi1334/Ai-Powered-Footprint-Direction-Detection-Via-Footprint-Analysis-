# YOLOv8 Footprint Direction Classification

This guide explains how to train a YOLOv8 classification model to classify footprint directions (North, South, East, West).

## 📁 Required Folder Structure

The data should be organized as follows:

```
data/
  train/
    North/    (or north/)
    South/    (or south/)
    East/     (or east/)
    West/     (or west/)
  val/
    North/    (or north/)
    South/    (or south/)
    East/     (or east/)
    West/     (or west/)
```

**Note:** YOLOv8 will automatically detect class names from folder names. Both capitalized (North, South, East, West) and lowercase (north, south, east, west) folder names work fine.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

Or install manually:
```bash
pip install --upgrade pip
pip install ultralytics torch torchvision matplotlib seaborn --extra-index-url https://download.pytorch.org/whl/cu121
```

### 2. Run Training Script

```bash
python train_yolov8.py
```

The script will guide you through:
- Installing dependencies (optional)
- Verifying environment
- Training the model
- Validating the model
- Generating predictions
- Creating visualizations
- Exporting to ONNX

### 3. Make Predictions

After training, use the inference script:

```bash
python infer.py path/to/test_image.jpg
```

## 📊 Training Configuration

The training uses the following configuration:
- **Model**: YOLOv8n-cls (nano classification model)
- **Epochs**: 15
- **Image Size**: 224x224
- **Batch Size**: 32
- **Learning Rate**: 0.001
- **Dropout**: 0.2
- **Patience**: 5 (early stopping)
- **Augmentation**: False (important for directional classification - no flips/rotations)
- **Seed**: 42 (for reproducibility)

## 📁 Output Files

After training, you'll find:

```
runs/classify/
  train/
    weights/
      best.pt          # Best model weights
      best.onnx        # ONNX export (if exported)
    results.json       # Training metrics
    accuracy_loss_curves.png  # Training curves
  val/
    confusion_matrix.png      # Confusion matrix
    results.json              # Validation metrics
  predict/
    [validation images with predictions]
```

## 🔧 Manual Training (Alternative)

If you prefer to run commands manually:

### Train:
```bash
yolo classify train \
  data=data \
  model=yolov8n-cls.pt \
  epochs=15 \
  imgsz=224 \
  batch=32 \
  lr0=0.001 \
  dropout=0.2 \
  patience=5 \
  augment=False \
  seed=42
```

### Validate:
```bash
yolo classify val \
  model=runs/classify/train/weights/best.pt \
  data=data \
  plots=True
```

### Predict:
```bash
yolo classify predict \
  model=runs/classify/train/weights/best.pt \
  source=data/val \
  imgsz=224 \
  save=True
```

### Export ONNX:
```bash
yolo export \
  model=runs/classify/train/weights/best.pt \
  format=onnx
```

## 📈 Monitoring Training

- **Training metrics**: Check `runs/classify/train/results.json`
- **Visualization**: Run the visualization step in `train_yolov8.py` or manually plot from `results.json`
- **Confusion matrix**: Available in `runs/classify/val/confusion_matrix.png` after validation

## 🎯 Tips

1. **Augmentation**: Keep `augment=False` to preserve directional information (no flips/rotations)
2. **Class Balance**: Ensure balanced classes for best results
3. **Image Quality**: Use consistent image sizes and quality
4. **Validation**: Monitor validation accuracy to avoid overfitting
5. **Early Stopping**: The model uses patience=5 to stop early if validation doesn't improve

## 🐛 Troubleshooting

### CUDA Issues
If CUDA is not available, PyTorch will fall back to CPU (slower but works).

### Folder Names
If your folders use different capitalization, YOLOv8 will automatically detect class names. The inference script will use the class names from the trained model.

### Out of Memory
Reduce batch size:
```bash
yolo classify train ... batch=16  # or batch=8
```

### Model Not Found
Make sure training completed successfully. Check `runs/classify/train/weights/best.pt` exists.

## 📝 Notes

- The model uses YOLOv8n-cls (nano) for fast training. For better accuracy, try `yolov8s-cls.pt` or `yolov8m-cls.pt`
- Training time depends on dataset size and hardware
- GPU recommended for faster training (CUDA support included in requirements)

