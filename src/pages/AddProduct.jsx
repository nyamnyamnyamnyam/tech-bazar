import React from "react";
import { CategContext } from "../components/CategContext";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useForm } from "react-hook-form";
import { addProduct } from "../api";
import { uploadImage } from "../utils/cloudinaryUtils";
import Swal from "sweetalert2";

const AddProduct = () => {
  const { categories, conditions } = useContext(CategContext);
  const { user } = useContext(UserContext);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const addNewProduct = async (data) => {
    try {
      const files = Array.from(data.images || []);
      const uploaded = await Promise.all(files.map((file) => uploadImage(file)));

      if (uploaded.some((img) => img === null)) {
        throw new Error("Valamelyik kép feltöltése nem sikerült");
      }

      const images = uploaded.map((img) => ({ url: img.url, public_id: img.public_id }));

      const { images: _, ...rest } = data;
      const newProduct = { ...rest, price: Number(data.price), uid: user.uid, images };

      await addProduct(newProduct);
      Swal.fire("Sikeres hozzáadás");
      reset();
    } catch (error) {
      console.log(error.message);
      Swal.fire({ icon: "error", title: "Oops...", text: error.message });
    }
  };

  return (
    <div className="flex flex-col items-center py-8">
      <h1 className="text-2xl font-bold text-gray-950 mb-4">Hirdetés Feladása</h1>
      <form onSubmit={handleSubmit(addNewProduct)} className="w-full max-w-md [&_.input]:w-full [&_.select]:w-full [&_.file-input]:w-full">
        <fieldset className="fieldset">
          <label className="label text-gray-950">Termék neve</label>
          <input
            type="text"
            {...register("title", { required: "A termék neve kötelező" })}
            className="input bg-white text-gray-950 text-bold"
          />
          {errors.title && (
            <p className="text-sm text-error text-center">
              {errors.title.message}
            </p>
          )}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label text-gray-950">kategóriák *</label>
          <select
            className="select bg-white text-gray-950"
            {...register("categoryId", { required: "Válasz egy kategóriát!" })}
          >
            <option value="">Válasz egy kategóriát</option>
            {categories?.map((obj) => (
              <option key={obj.id} value={obj.id}>
                {obj.name}
              </option>
            ))}
          </select>
          {errors.categoryId && (
            <p className="text-sm text-error text-center">
              {errors.categoryId.message}
            </p>
          )}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label text-gray-950">Állapot *</label>
          <select
            className="select bg-white text-gray-950"
            {...register("conditionId", {
              required: "Adja meg a terméknek az állapotát",
            })}
          >
            <option value="">Válasz egy állapotot</option>
            {conditions?.map((obj) => (
              <option key={obj.id} value={obj.id}>
                {obj.name}
              </option>
            ))}
          </select>
          {errors.conditionId && (
            <p className="text-sm text-error text-center">
              {errors.conditionId.message}
            </p>
          )}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label text-gray-950">Termék ára *</label>
          <input
            type="number"
            className= "input bg-white text-gray-950"
            {...register("price", {
              required: "Kötelező megadni a termék árát",
              min: {
                value: 1,
                message: "Az ár legalább 1 Forintnak kell lenni-e",
              },
            })}
          />
          {errors.price && (
            <p className="text-sm text-error text-center">
              {errors.price.message}
            </p>
          )}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label text-gray-950">Termék leírása *</label>
          <textarea
            className="input bg-white text-gray-950"
            {...register("description", {
              required: "Kötelező megadni a terméknek a leírását ",
            })}
          ></textarea>
          {errors.description && (
            <p className="text-sm text-error text-center">
              {errors.description.message}
            </p>
          )}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label text-gray-950" htmlFor="images">
            Kép hozzáadása *
          </label>
          <input
            id="images"
            type="file"
            accept="image/*"
            multiple
            className="file-input bg-white text-gray-950"
            {...register("images", {
              required: "Legalább egy képet adj meg!",
              validate: (files) =>
                Array.from(files).every((f) => f.size < 5 * 1024 * 1024) ||
                "Egy kép legfeljebb 300 KB lehet!",
            })}
          />
          {errors.images && (
            <p className="text-sm text-error text-center">
              {errors.images.message}
            </p>
          )}
        </fieldset>

        <div className="flex gap-2 mt-4">
          <button type="submit" className="btn btn-black">
            Hirdetés Közzététele
          </button>
          <button
            type="button"
            className="btn btn-error btn-outline"
            onClick={() => reset()}
          >
            Törlés
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
