import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import PageTransition from "../components/common/PageTransition";
import { CATEGORIES } from "../constants/categories";
import { postService } from "../services/postService";
import { FiUploadCloud } from "../utils/icons";

const compressImage = (file, maxWidth = 1800, quality = 0.82) =>
  new Promise((resolve) => {
    if (!file.type.startsWith("image/")) return resolve(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, maxWidth / image.width);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(image.src);
          if (!blob) return resolve(file);
          resolve(new File([blob], file.name, { type: "image/jpeg", lastModified: Date.now() }));
        },
        "image/jpeg",
        quality
      );
    };
    image.onerror = () => resolve(file);
    image.src = URL.createObjectURL(file);
  });

export default function UploadPost() {
  const [preview, setPreview] = useState("");
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: postService.create,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast.success("Pin published");
      navigate(`/posts/${data.post._id}`);
    },
  });

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!file) {
      toast.error("Choose an image first");
      return;
    }
    const formData = new FormData(event.currentTarget);
    formData.set("image", await compressImage(file));
    setProgress(1);
    mutation.mutate({
      formData,
      onUploadProgress: (event) => {
        if (event.total) setProgress(Math.round((event.loaded * 100) / event.total));
      },
    });
  };

  const setSelectedFile = (selectedFile) => {
    setFile(selectedFile || null);
    setPreview(selectedFile ? URL.createObjectURL(selectedFile) : "");
  };

  const onFile = (event) => {
    setSelectedFile(event.target.files?.[0]);
  };

  return (
    <PageTransition>
      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-8 md:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={onSubmit} className="rounded-lg border border-zinc-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
          <h1 className="text-2xl font-semibold">Upload a new pin</h1>
          <div className="mt-6 space-y-4">
            <label
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                setSelectedFile(event.dataTransfer.files?.[0]);
              }}
              className={`grid min-h-64 cursor-pointer place-items-center overflow-hidden rounded-lg border border-dashed transition ${
                dragging ? "border-berry bg-berry/10" : "border-zinc-300 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950"
              }`}
            >
              <input className="sr-only" name="image" type="file" accept="image/*" required onChange={onFile} />
              {preview ? (
                <img src={preview} alt="Upload preview" className="h-full max-h-[520px] w-full object-cover" />
              ) : (
                <span className="grid place-items-center gap-3 p-8 text-center text-zinc-500">
                  <FiUploadCloud size={42} />
                  <span className="text-sm font-medium">Drop an image here or click to browse</span>
                </span>
              )}
            </label>
            <Input label="Title" name="title" required placeholder="Editorial kitchen moodboard" />
            <label className="block space-y-2">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Description</span>
              <textarea name="description" rows="5" className="w-full rounded-lg border border-zinc-200 bg-white p-3 text-sm outline-none focus:border-ink focus:ring-4 focus:ring-zinc-900/10 dark:border-white/10 dark:bg-white/5" />
            </label>
            <label className="block space-y-2">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Category</span>
              <select name="category" className="h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm text-zinc-900 dark:border-white/10 dark:bg-zinc-950 dark:text-white">
                {CATEGORIES.filter((item) => item !== "All").map((item) => <option className="bg-white text-zinc-900" key={item}>{item}</option>)}
              </select>
            </label>
            <Input label="Tags" name="tags" placeholder="interior, neutral, texture" />
          </div>
          {mutation.isPending && (
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-white/10">
              <div className="h-full rounded-full bg-berry transition-all" style={{ width: `${progress}%` }} />
            </div>
          )}
          <Button type="submit" className="mt-6 w-full" disabled={mutation.isPending}>{mutation.isPending ? `Publishing ${progress}%` : "Publish pin"}</Button>
        </form>
      </section>
    </PageTransition>
  );
}
